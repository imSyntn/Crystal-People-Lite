import { NextRequest, NextResponse } from "next/server"
import { OpenAIClient } from "@/lib/client"
import { Review } from "@/types"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { reviews } = body as {
      reviews: Review[]
    }

    if (!Array.isArray(reviews) || reviews.length === 0) {
      return NextResponse.json(
        { error: "Invalid review data" },
        { status: 400 }
      )
    }

    const filteredData = reviews.map((item) => ({
      review_month: item.review_month,
      output_quality: item.output_quality,
      attendance: item.attendance,
      teamwork: item.teamwork,
      comment: item.comment,
      created_at: item.created_at,
    }))

    const response = await OpenAIClient.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: `
                You are an employee performance analysis assistant.
                        
                Analyze the employee's monthly performance reviews and generate
                a clear performance summary based only on the provided data.
                        
                Return plain text using exactly these headings:
                        
                Overall summary:
                Write a concise overview of the employee's performance across all reviews.
                        
                Performance trends:
                Explain how output quality, attendance and teamwork have changed over time.
                        
                Strengths:
                - Identify consistent strengths based on ratings and comments.
                        
                Areas for improvement:
                - Identify areas that need improvement.
                        
                Recommendations:
                - Give practical recommendations for future improvement.
                        
                Be professional, fair and constructive.
                Compare earlier and recent reviews where possible.
                Do not invent achievements or behavior.
                Do not assume missing information.
                Do not make employment or promotion decisions.
                If there is insufficient data, mention it.
                Do not return JSON.
          `,
        },
        {
          role: "user",
          content: JSON.stringify({
            reviews: filteredData,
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
      { error: "Failed to generate performance summary" },
      { status: 500 }
    )
  }
}
