import { supabaseAdmin } from "@/lib/admin"
import { requireRole } from "@/lib/auth"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const session = await requireRole("manager")

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const supabase = supabaseAdmin
    const { data, error } = await supabase
      .from("employees")
      .select("*")
      .eq("role", "employee")

    if (error) {
      return NextResponse.json({ error }, { status: 400 })
    }
    return NextResponse.json({ data }, { status: 200 })
  } catch (error) {
    console.log(error)
    return NextResponse.json({ error }, { status: 200 })
  }
}
