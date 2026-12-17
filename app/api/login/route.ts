import { NextRequest, NextResponse } from "next/server"
import * as bcrypt from "bcrypt"
import { loginSchema } from "@/schema/auth.schema"
import { supabaseAdmin } from "@/lib/admin"
import { createSession } from "@/lib/session"

const employeePass =
  "$2a$12$1GWejTLpIw9YQOMWn/NdRuy.AmgboKUXdRkJPOi78RypfwnhzqtIK" // Employee@123
const managerPass =
  "$2a$12$02T/t01kA4bGMIG/0KIxgeLfX3odJ04yo3a3gaRqkfB8t2FDiGt.6" //Manager@123

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const result = loginSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        {
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }
    console.log("data", result)
    const supabase = supabaseAdmin
    const { data: employee, error } = await supabase
      .from("employees")
      .select("id, name, email, role")
      .eq("email", result.data.email.toLowerCase().trim())
      .maybeSingle()

    console.log(error)
    console.log(employee)

    if (error || !employee) {
      return NextResponse.json(
        {
          errors: {
            root: ["Invalid email or password."],
          },
        },
        { status: 401 }
      )
    }

    const pass = employee.role == "manager" ? managerPass : employeePass

    const isValid = await bcrypt.compare(result.data.password, pass)

    if (!isValid) {
      return NextResponse.json(
        {
          errors: {
            root: ["Invalid email or password."],
          },
        },
        { status: 401 }
      )
    }

    await createSession({
      userId: employee.id,
      name: employee.name,
      email: employee.email,
      role: employee.role,
    })

    return NextResponse.json({
      message: "Login successful.",
      user: {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
      },
    })
  } catch (error) {
    console.log("error", error)
    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 }
    )
  }
}
