import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import PreformanceSummary from "./PreformanceSummary"
import { EmployeeReviewesData } from "@/types"
import ReactMarkdown from "react-markdown"

const PreformanceDetails = ({
  employee,
}: {
  employee: EmployeeReviewesData
}) => {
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
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-4">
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
                <div className="flex items-center justify-between gap-4">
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
                  <div className="prose prose-sm dark:prose-invert max-w-none rounded-xl bg-accent p-4 text-sm text-muted-foreground">
                    <ReactMarkdown>{review.comment}</ReactMarkdown>
                  </div>
                </div>

                {index !== reviews.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default PreformanceDetails
