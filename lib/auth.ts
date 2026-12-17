import "server-only"
import { redirect } from "next/navigation"
import { getSession } from "@/lib/session"

export async function requireAuth() {
  const session = await getSession()

  if (!session) {
    return null
  }

  return session
}

export async function requireRole(role: "manager" | "employee") {
  const session = await requireAuth()

  if (!session || session.role !== role) {
    return null
  }

  return session
}
