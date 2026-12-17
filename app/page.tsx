import { LoginForm } from "@/components/login-form"
import { getSession } from "@/lib/session"
import { redirect } from "next/navigation"

export default async function Page() {
  const session = await getSession()

  if (session) {
    redirect(
      session.role === "manager" ? "/manager" : `/employee/${session.userId}`
    )
  }

  return (
    <div className="flex w-full flex-1 items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  )
}
