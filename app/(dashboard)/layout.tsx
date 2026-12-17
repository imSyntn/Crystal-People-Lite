import { requireAuth } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await requireAuth()
  if (!session) redirect("/")

  return <>{children}</>
}
