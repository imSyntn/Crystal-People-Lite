import { requireRole } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function Page({ params }: { params: { id: string } }) {
  const session = await requireRole("manager")
  if (!session) redirect("/employee")

  const { id } = await params
  return <div>Employee: {id}</div>
}
