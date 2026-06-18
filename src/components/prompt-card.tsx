"use client"

import { useState } from "react"
import { Star, Copy, Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import type { PromptRecord, PromptCategory } from "@/lib/types"

const categoryConfig: Record<PromptCategory, { label: string }> = {
  feature: { label: "FEAT" },
  bugfix: { label: "FIX" },
  "ui-polish": { label: "UI" },
  docs: { label: "DOCS" },
  git: { label: "GIT" },
  review: { label: "REV" },
}

interface PromptCardProps {
  prompt: PromptRecord
  className?: string
}

export function PromptCard({ prompt, className }: PromptCardProps) {
  const [isFavorite, setIsFavorite] = useState(prompt.isFavorite)
  const [copied, setCopied] = useState(false)
  const cat = categoryConfig[prompt.category]

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsFavorite(!isFavorite)
  }

  return (
    <div
      className={cn(
        "group flex flex-col gap-2.5 rounded-lg border border-border bg-card px-4 py-3 transition-all duration-150",
        "hover:border-border/70",
        className
      )}
    >
      {/* Top: category chip + actions */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold font-mono tracking-wider bg-muted text-muted-foreground">
          {cat.label}
        </span>
        <div className="flex items-center gap-0.5">
          <button
            onClick={handleCopy}
            className={cn(
              "inline-flex size-6 items-center justify-center rounded transition-all",
              copied ? "bg-emerald-50 text-emerald-600" : "text-muted-foreground/30 hover:text-muted-foreground hover:bg-muted"
            )}
          >
            <Copy className="size-3" />
          </button>
          <button
            onClick={handleFavorite}
            className={cn(
              "inline-flex size-6 items-center justify-center rounded transition-all",
              isFavorite ? "text-amber-500" : "text-muted-foreground/30 hover:text-amber-500 hover:bg-muted"
            )}
          >
            <Heart className={cn("size-3", isFavorite && "fill-current")} />
          </button>
        </div>
      </div>

      {/* Title */}
      <h4 className="text-[13px] font-semibold leading-snug tracking-tight text-foreground line-clamp-2">
        {prompt.title}
      </h4>

      {/* Reuse hint */}
      <p className="text-[11px] text-muted-foreground/70 leading-relaxed line-clamp-1">
        {prompt.reuseSuggestion}
      </p>

      {/* Bottom meta */}
      <div className="flex items-center justify-between text-[11px]">
        <span className="inline-flex items-center gap-1 text-muted-foreground/60 font-mono">
          <Star className="size-3 fill-amber-400 text-amber-400" />
          {prompt.rating}/5 · {prompt.usageCount}x
        </span>
        <span className="text-muted-foreground/40 font-mono truncate max-w-[120px]">
          {prompt.relatedProjectName}
        </span>
      </div>
    </div>
  )
}
