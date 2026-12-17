import "server-only"
import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"

const secret = process.env.SESSION_SECRET

if (!secret) {
  throw new Error("SESSION_SECRET is missing")
}

const key = new TextEncoder().encode(secret)

export type SessionPayload = {
  userId: string
  name: string
  email: string
  role: "manager" | "employee"
}

const COOKIE_NAME = "session"

export async function createSession(payload: SessionPayload) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key)

  const cookieStore = await cookies()

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value

  if (!token) return null

  try {
    const { payload } = await jwtVerify(token, key)

    if (
      typeof payload.userId !== "string" ||
      typeof payload.email !== "string" ||
      !["manager", "employee"].includes(payload.role as string)
    ) {
      return null
    }

    return {
      userId: payload.userId,
      name: typeof payload.name === "string" ? payload.name : payload.email,
      email: payload.email,
      role: payload.role as SessionPayload["role"],
    }
  } catch {
    return null
  }
}

export async function deleteSession() {
  const cookieStore = await cookies()

  cookieStore.delete(COOKIE_NAME)
}
