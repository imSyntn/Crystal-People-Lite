import ReviewForm from "@/components/manager/ReviewForm"
import { requireRole } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params
  const session = await requireRole("manager")
  if (!session) redirect(`/employee/${id}`)

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6 sm:px-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Add Performance Review
        </h1>
        <p className="text-sm text-muted-foreground">
          Evaluate employee performance for the selected month.
        </p>
      </div>

      <ReviewForm employeeId={id} />
    </div>
  )
}
