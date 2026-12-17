import { LoginForm } from "@/components/login-form"
import ManagerPage from "@/components/manager/ManagerPage"
import { requireRole } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function Page() {
  const session = await requireRole("manager")
  if (!session) redirect("/")

  return <ManagerPage />
}
