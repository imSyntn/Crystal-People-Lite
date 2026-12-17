"use client"

import { useEffect, useState } from "react"
import { Loader2 } from "lucide-react"
import { EmployeeReviewesData } from "@/types"
import ProfileCard from "./ProfileCard"
import PreformanceDetails from "./PreformanceDetails"

export default function EmployeeDetails({
  employeeId,
}: {
  employeeId: string
}) {
  const [employee, setEmployee] = useState<EmployeeReviewesData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchEmployee() {
      try {
        const response = await fetch(`/api/employee/${employeeId}`)
        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.error || "Failed to fetch employee")
        }

        setEmployee(result.data)
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong"
        )
      } finally {
        setLoading(false)
      }
    }

    fetchEmployee()
  }, [employeeId])

  if (loading) {
    return (
      <div className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-6 sm:px-6">
        <Loader2 className="animate-spin" />
      </div>
    )
  }

  if (error || !employee) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
        <p className="text-sm text-destructive">
          {error || "Employee not found"}
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6">
      <ProfileCard employee={employee} />
      <PreformanceDetails employee={employee} />
    </div>
  )
}
