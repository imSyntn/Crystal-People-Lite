import { NextRequest, NextResponse } from "next/server"
import { requireRole } from "@/lib/auth"
import { supabaseAdmin } from "@/lib/admin"
import { reviewSchema } from "@/schema/review.schema"

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireRole("manager")

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params

    const body = await request.json()
    const validation = reviewSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          issues: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const { reviewMonth, outputQuality, attendance, teamwork, comment } =
      validation.data

    const { data: employee, error: employeeError } = await supabaseAdmin
      .from("employees")
      .select("id, role")
      .eq("id", id)
      .single()

    if (employeeError || !employee || employee.role !== "employee") {
      return NextResponse.json({ error: "Employee not found" }, { status: 404 })
    }

    const { data, error } = await supabaseAdmin
      .from("reviews")
      .insert({
        employee_id: id,
        manager_id: session.userId,
        review_month: `${reviewMonth}-01`,
        output_quality: outputQuality,
        attendance,
        teamwork,
        comment,
      })
      .select()
      .single()

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          {
            error: "A review already exists for this employee and month.",
          },
          { status: 409 }
        )
      }

      console.error("Supabase review insertion error:", error)

      return NextResponse.json(
        { error: "Failed to submit review." },
        { status: 500 }
      )
    }

    return NextResponse.json(
      {
        message: "Review submitted successfully.",
        review: data,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Review submission error:", error)

    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    )
  }
}
