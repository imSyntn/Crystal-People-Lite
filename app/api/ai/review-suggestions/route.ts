import { NextRequest, NextResponse } from "next/server"
import { requireRole } from "@/lib/auth"
import { OpenAIClient } from "@/lib/client"

export async function POST(request: NextRequest) {
  try {
    const session = await requireRole("manager")

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const body = await request.json()

    const { scores, comment } = body

    const dimensions = [
      scores?.outputQuality,
      scores?.attendance,
      scores?.teamwork,
    ]

    if (
      !dimensions.every(
        (score) => Number.isInteger(score) && score >= 1 && score <= 5
      )
    ) {
      return NextResponse.json(
        { error: "Invalid review data" },
        { status: 400 }
      )
    }

    const response = await OpenAIClient.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: `
            You are an employee performance review assistant.

            Analyze the manager's scores and written feedback.

            Return your response in the following exact format:

            Summary:
            Write a concise performance summary.

            Strengths:
            - List employee strengths.

            Improvements:
            - List areas that need improvement.

            Next month goals:
            - List actionable goals for next month.

            Rules:
            - Use these exact headings.
            - Keep the response professional and constructive.
            - Never invent employee achievements or behavior.
            - Base everything on the provided scores and comments.
            - Do not change the manager's scores.
            - Return plain text only. Do not use JSON.
                  `,
        },
        {
          role: "user",
          content: JSON.stringify({
            scores,
            managerComment: comment,
          }),
        },
      ],
    })

    const content = response.choices[0]?.message.content

    if (!content) {
      throw new Error("AI returned an empty response")
    }

    return NextResponse.json({
      data: content,
    })
  } catch (error) {
    console.error("AI review error:", error)

    return NextResponse.json(
      { error: "Failed to generate AI suggestions" },
      { status: 500 }
    )
  }
}
