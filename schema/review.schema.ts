import z from "zod"

export const reviewSchema = z.object({
  reviewMonth: z
    .string()
    .min(1, "Please select a review month")
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Invalid review month")
    .refine(
      (month) => month <= new Date().toISOString().slice(0, 7),
      "Future reviews are not allowed"
    ),
  outputQuality: z.number().min(1).max(5),
  attendance: z.number().min(1).max(5),
  teamwork: z.number().min(1).max(5),
  comment: z
    .string()
    .trim()
    .min(5, "Comment must be at least 5 characters")
    .max(1000, "Comment cannot exceed 1000 characters"),
})
