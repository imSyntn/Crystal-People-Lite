"use client"

import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { reviewSchema } from "@/schema/review.schema"
import { Loader2, Sparkle } from "lucide-react"
import { useRef, useState } from "react"

const ratings = [
  { name: "outputQuality", label: "Output Quality" },
  { name: "attendance", label: "Attendance" },
  { name: "teamwork", label: "Teamwork" },
] as const

type ReviewFormValues = z.infer<typeof reviewSchema>

interface ReviewFormProps {
  employeeId: string
}

export default function ReviewForm({ employeeId }: ReviewFormProps) {
  const router = useRouter()
  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      reviewMonth: "",
      outputQuality: 3,
      attendance: 3,
      teamwork: 3,
      comment: "",
    },
  })
  const monthInputRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = form

  const [aiLoading, setAiLoading] = useState(false)

  const generateComment = async () => {
    try {
      setAiLoading(true)

      const response = await fetch("/api/ai/review-suggestions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          scores: {
            outputQuality: watch("outputQuality"),
            attendance: watch("attendance"),
            teamwork: watch("teamwork"),
          },
          comment: watch("comment"),
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to generate comment")
      }

      setValue("comment", result.data, {
        shouldValidate: true,
        shouldDirty: true,
      })
    } catch (error) {
      setError("root", {
        message:
          error instanceof Error ? error.message : "AI generation failed",
      })
    } finally {
      setAiLoading(false)
    }
  }

  async function onSubmit(values: ReviewFormValues) {
    try {
      const response = await fetch(`/api/employee/${employeeId}/review`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          outputQuality: values.outputQuality,
          attendance: values.attendance,
          teamwork: values.teamwork,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit review")
      }

      router.push(`/employee/${employeeId}`)
      router.refresh()
    } catch (error) {
      setError("root", {
        message:
          error instanceof Error ? error.message : "Something went wrong",
      })
    }
  }

  const userCommented = watch("comment")

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Performance Details</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="reviewMonth">Review Month</Label>
            <Input
              id="reviewMonth"
              disabled={aiLoading}
              type="month"
              onClick={() => monthInputRef.current?.showPicker()}
              {...register("reviewMonth")}

              ref={(e) => {
                register("reviewMonth").ref(e)
                monthInputRef.current = e
              }}
            />
            {errors.reviewMonth && (
              <p className="text-sm text-destructive">
                {errors.reviewMonth.message}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {ratings.map(({ name, label }) => (
              <div key={name} className="space-y-2">
                <Label>{label}</Label>

                <Select
                  disabled={aiLoading}
                  value={String(watch(name))}
                  onValueChange={(value) =>
                    setValue(name, Number(value) as 1 | 2 | 3 | 4 | 5, {
                      shouldValidate: true,
                      shouldDirty: true,
                    })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select rating" />
                  </SelectTrigger>

                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <SelectItem key={rating} value={String(rating)}>
                        {rating} / 5
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {errors[name] && (
                  <p className="text-sm text-destructive">
                    {errors[name].message}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="comment">Manager Comments</Label>
              <Button
                type="button"
                variant="ai"
                size="sm"
                onClick={generateComment}
                disabled={aiLoading}
              >
                {aiLoading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkle />
                    {userCommented ? "Update review" : "Generate comment"}
                  </>
                )}
              </Button>
            </div>
            <Textarea
              id="comment"
              placeholder="Write your feedback or generate it using AI..."
              rows={5}
              disabled={aiLoading}
              {...register("comment")}
            />

            {errors.comment && (
              <p className="text-sm text-destructive">
                {errors.comment.message}
              </p>
            )}
          </div>

          {errors.root && (
            <p className="text-sm text-destructive">{errors.root.message}</p>
          )}

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isSubmitting}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
