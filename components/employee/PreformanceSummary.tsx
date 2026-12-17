"use client"

import { Review } from "@/types"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Loader2, Sparkle } from "lucide-react"
import { Button } from "../ui/button"
import ReactMarkdown from "react-markdown"

const PerformanceSummary = ({ review }: { review: Review[] }) => {
  const [aiLoading, setAiLoading] = useState(false)
  const [data, setData] = useState("")
  const [error, setError] = useState("")

  const generatePerformanceSummary = async () => {
    try {
      setAiLoading(true)
      setError("")
      setData("")

      const response = await fetch("/api/ai/preformance-summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ reviews: review }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to generate summary")
      }

      setData(result.data)
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to generate summary"
      )
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="ai"
          disabled={!review.length}
          onClick={generatePerformanceSummary}
        >
          <Sparkle />
          Generate summary
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {aiLoading ? "Generating Summary..." : "Performance Summary"}
          </DialogTitle>
          <DialogDescription>
            AI will summarize all performance reviews and generate an overall
            performance summary.
          </DialogDescription>
        </DialogHeader>

        <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
          {aiLoading ? (
            <div className="flex justify-center py-6">
              <Loader2 className="animate-spin" />
            </div>
          ) : (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <ReactMarkdown>{data}</ReactMarkdown>
            </div>
          )}
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <Button
          onClick={generatePerformanceSummary}
          disabled={aiLoading || !review.length}
        >
          {aiLoading
            ? "Generating..."
            : data
              ? "Regenerate Summary"
              : "Generate Summary"}
        </Button>
      </DialogContent>
    </Dialog>
  )
}

export default PerformanceSummary
