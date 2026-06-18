import { cn } from "@/lib/utils"
import type { ProjectStatus, RiskLevel } from "@/lib/types"

// ─── StatusBadge ───

const statusConfig: Record<ProjectStatus, { label: string; className: string }> = {
  active: { label: "活跃", className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  paused: { label: "暂停", className: "bg-amber-50 text-amber-700 border-amber-200" },
  completed: { label: "已完成", className: "bg-blue-50 text-blue-700 border-blue-200" },
  archived: { label: "已归档", className: "bg-zinc-100 text-zinc-500 border-zinc-200" },
}

interface StatusBadgeProps {
  status: ProjectStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status]
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium leading-normal",
        config.className,
        className
      )}
    >
      <span className={cn("mr-1 inline-block size-1.5 rounded-full",
        status === "active" && "bg-emerald-500",
        status === "paused" && "bg-amber-500",
        status === "completed" && "bg-blue-500",
        status === "archived" && "bg-zinc-400",
      )} />
      {config.label}
    </span>
  )
}

// ─── RiskBadge ───

const riskConfig: Record<RiskLevel, { label: string; className: string }> = {
  low: { label: "低风险", className: "bg-zinc-50 text-zinc-600 border-zinc-200" },
  medium: { label: "中风险", className: "bg-amber-50 text-amber-700 border-amber-200" },
  high: { label: "高风险", className: "bg-orange-50 text-orange-700 border-orange-200" },
  critical: { label: "严重", className: "bg-rose-50 text-rose-700 border-rose-200" },
}

interface RiskBadgeProps {
  level: RiskLevel
  className?: string
}

export function RiskBadge({ level, className }: RiskBadgeProps) {
  const config = riskConfig[level]
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium leading-normal",
        config.className,
        className
      )}
    >
      {level !== "low" && (
        <span className={cn("mr-1 inline-block size-1.5 rounded-full",
          level === "medium" && "bg-amber-500",
          level === "high" && "bg-orange-500",
          level === "critical" && "bg-rose-500",
        )} />
      )}
      {config.label}
    </span>
  )
}
