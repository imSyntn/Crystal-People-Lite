import { LoginForm } from "@/components/login-form"
import { requireRole } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function Page() {
  const session = await requireRole("employee")
  if (!session) redirect("/")
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">employee</div>
    </div>
  )
}
