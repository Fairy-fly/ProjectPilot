import { type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  label: string
  value: number | string
  signal?: "ok" | "warn" | "neutral"
  trendValue?: string
  icon: LucideIcon
  className?: string
}

export function StatCard({ label, value, signal = "neutral", trendValue, icon: Icon, className }: StatCardProps) {
  const signalDot =
    signal === "ok"
      ? "bg-emerald-500"
      : signal === "warn"
        ? "bg-amber-500"
        : "bg-muted-foreground/25"

  return (
    <div
      className={cn(
        "group flex flex-col gap-2.5 rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-150",
        "hover:border-border/70",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-muted-foreground/60 font-mono uppercase tracking-wider">
          {label}
        </span>
        <div className="flex items-center gap-1.5">
          <span className={cn("inline-block size-1.5 rounded-full", signalDot)} />
          <Icon className="size-3.5 text-muted-foreground/40" />
        </div>
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-[26px] font-semibold tracking-tight text-foreground leading-none font-mono tabular-nums">
          {value}
        </span>
        {trendValue && (
          <span className="text-[11px] font-medium text-muted-foreground/60">
            {trendValue}
          </span>
        )}
      </div>
    </div>
  )
}
