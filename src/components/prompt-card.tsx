"use client"

import { useState } from "react"
import { Star, Copy, Heart, Pencil, Trash2 } from "lucide-react"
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
  onEdit?: (prompt: PromptRecord) => void
  onDelete?: (id: string) => void
  onToggleFavorite?: (id: string) => void
}

export function PromptCard({ prompt, className, onEdit, onDelete, onToggleFavorite }: PromptCardProps) {
  const [copied, setCopied] = useState(false)
  const isFavorite = prompt.isFavorite
  const cat = categoryConfig[prompt.category]
  const hasActions = onEdit || onDelete

  const copyText = async (text: string) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return
    }

    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.style.position = "fixed"
    textarea.style.opacity = "0"
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand("copy")
    document.body.removeChild(textarea)
  }

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await copyText([prompt.title, prompt.reuseSuggestion].filter(Boolean).join("\n\n"))
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onToggleFavorite?.(prompt.id)
  }

  return (
    <div
      className={cn(
        "group flex flex-col rounded-lg border border-border bg-card transition-all duration-150",
        "hover:border-border/70",
        className
      )}
    >
      <div className="flex flex-col gap-2.5 px-4 py-3">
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

      {/* Inline action bar — takes layout space, never overlaps content */}
      {hasActions && (
        <div className="flex items-center justify-end gap-1.5 border-t border-border/50 px-4 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          {onEdit && (
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onEdit(prompt) }}
              className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            >
              <Pencil className="size-2.5" />编辑
            </button>
          )}
          {onDelete && (
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDelete(prompt.id) }}
              className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-medium text-rose-500/70 hover:text-rose-600 hover:bg-rose-50 transition-all"
            >
              <Trash2 className="size-2.5" />删除
            </button>
          )}
        </div>
      )}
    </div>
  )
}
