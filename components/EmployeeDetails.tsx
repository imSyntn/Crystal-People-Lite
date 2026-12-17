"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Loader2 } from "lucide-react"
import { Employee, Review } from "@/types"
import PreformanceSummary from "./employee/PreformanceSummary"
import { useUser } from "./user-provider"

interface EmployeeData extends Employee {
  reviews: Review[]
}

export default function EmployeeDetails({
  employeeId,
}: {
  employeeId: string
}) {
  const router = useRouter()
  const { user } = useUser()

  const [employee, setEmployee] = useState<EmployeeData | null>(null)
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
      <div className="space-y-4 p-6">
        <Loader2 className="animate-spin" />
      </div>
    )
  }

  if (error || !employee) {
    return (
      <div className="p-6">
        <p className="text-sm text-destructive">
          {error || "Employee not found"}
        </p>
      </div>
    )
  }

  const reviews = [...(employee.reviews ?? [])].sort(
    (a, b) =>
      new Date(b.review_month).getTime() - new Date(a.review_month).getTime()
  )

  const formatMonth = (date: string) =>
    new Date(`${date.slice(0, 7)}-02T00:00:00`).toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
    })

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 p-6">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap justify-between">
            <CardTitle>{employee.name}</CardTitle>

            {user?.role == "manager" && (
              <Button
                onClick={() => router.push(`/employee/${employeeId}/review`)}
              >
                Add Review
              </Button>
            )}
          </div>
          <CardDescription>Employee Details</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-muted-foreground">Employee ID</p>
              <p className="text-sm font-medium">{employee.id}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="text-sm font-medium">{employee.email}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Department</p>
              <p className="text-sm font-medium">{employee.department}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Role</p>
              <Badge variant="secondary" className="capitalize">
                {employee.role}
              </Badge>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Joined On</p>
              <p className="text-sm font-medium">
                {new Date(employee.created_at).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Performance Reviews</CardTitle>
            <PreformanceSummary review={reviews} />
          </div>
        </CardHeader>

        <CardContent className="min-h-[100px]">
          {reviews.length === 0 ? (
            <div className="flex min-h-[280px] items-center justify-center">
              <p className="text-center text-sm text-muted-foreground">
                No reviews found.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {reviews.map((review, index) => (
                <div key={review.id} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">
                        {formatMonth(review.review_month)}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Submitted {formatDate(review.created_at)}
                      </p>
                    </div>

                    <Badge variant="secondary">
                      {(
                        (review.output_quality +
                          review.attendance +
                          review.teamwork) /
                        3
                      ).toFixed(1)}{" "}
                      / 5
                    </Badge>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    {[
                      ["Output Quality", review.output_quality],
                      ["Attendance", review.attendance],
                      ["Teamwork", review.teamwork],
                    ].map(([label, value]) => (
                      <div key={label} className="space-y-1">
                        <p className="text-sm text-muted-foreground">{label}</p>
                        <p className="font-semibold">{value} / 5</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-medium">Comment</p>
                    <p className="text-sm text-muted-foreground">
                      {review.comment}
                    </p>
                  </div>

                  {index !== reviews.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
