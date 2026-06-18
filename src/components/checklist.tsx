"use client"

import { useState } from "react"
import { CheckCircle2, Circle, AlertTriangle, MinusCircle, ChevronDown, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ChecklistItem as ChecklistItemType, ChecklistGroupType } from "@/lib/types"

// ─── ChecklistItem Component ───

const statusIcons: Record<ChecklistItemType["status"], React.ComponentType<{ className?: string }>> = {
  passed: ({ className }) => <CheckCircle2 className={cn("size-4 text-emerald-500", className)} />,
  "in-progress": ({ className }) => <Circle className={cn("size-4 text-primary fill-primary/20", className)} />,
  pending: ({ className }) => <Circle className={cn("size-4 text-muted-foreground/30", className)} />,
  failed: ({ className }) => <AlertTriangle className={cn("size-4 text-rose-500", className)} />,
  skipped: ({ className }) => <MinusCircle className={cn("size-4 text-muted-foreground/30", className)} />,
}

interface ChecklistItemViewProps {
  item: ChecklistItemType
  className?: string
}

export function ChecklistItemView({ item, className }: ChecklistItemViewProps) {
  const [expanded, setExpanded] = useState(false)
  const StatusIcon = statusIcons[item.status]

  return (
    <div
      className={cn(
        "rounded-xl border border-border/60 bg-card px-4 py-3 transition-all duration-150",
        "hover:border-border",
        item.status === "failed" && "border-rose-200 bg-rose-50/50",
        className
      )}
    >
      <button
        onClick={() => item.note && setExpanded(!expanded)}
        className="flex w-full items-start gap-3 text-left"
      >
        <StatusIcon className="mt-0.5 shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={cn(
                "text-[13px] font-medium leading-snug",
                item.status === "passed" && "text-foreground/70 line-through",
                item.status === "failed" && "text-rose-700"
              )}
            >
              {item.title}
            </span>
            {/* Risk indicator */}
            {item.risk !== "low" && (
              <span
                className={cn(
                  "inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-medium",
                  item.risk === "critical" && "bg-rose-100 text-rose-700",
                  item.risk === "high" && "bg-orange-100 text-orange-700",
                  item.risk === "medium" && "bg-amber-100 text-amber-700"
                )}
              >
                {item.risk}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[12px] text-muted-foreground/70 leading-relaxed">
            {item.description}
          </p>
          {item.note && expanded && (
            <p className="mt-2 text-[12px] text-muted-foreground bg-muted/50 rounded-lg px-3 py-2 leading-relaxed">
              {item.note}
            </p>
          )}
        </div>
        {item.note && (
          <span className="shrink-0 text-muted-foreground/40 mt-0.5">
            {expanded ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
          </span>
        )}
      </button>
    </div>
  )
}

// ─── ChecklistGroup Component ───

interface ChecklistGroupViewProps {
  type: ChecklistGroupType
  label: string
  items: ChecklistItemType[]
  className?: string
}

export function ChecklistGroupView({ label, items, className }: ChecklistGroupViewProps) {
  const passedCount = items.filter((i) => i.status === "passed").length
  const totalCount = items.length
  const progress = totalCount > 0 ? Math.round((passedCount / totalCount) * 100) : 0

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {/* Group header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-[14px] font-semibold text-foreground tracking-tight">
            {label}
          </span>
          <span className="text-[12px] text-muted-foreground/60 tabular-nums">
            {passedCount}/{totalCount}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-1 w-20 overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                progress === 100 ? "bg-emerald-500" : progress > 0 ? "bg-primary/60" : "bg-muted"
              )}
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[11px] font-medium text-muted-foreground tabular-nums w-8 text-right">
            {progress}%
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <ChecklistItemView key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
