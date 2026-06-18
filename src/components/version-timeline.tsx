import { CheckCircle2, Circle, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ProjectPhase } from "@/lib/types"

interface VersionTimelineProps {
  phases: ProjectPhase[]
  className?: string
}

export function VersionTimeline({ phases, className }: VersionTimelineProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      {phases.map((phase, i) => {
        const isLast = i === phases.length - 1
        const isCompleted = phase.status === "completed"
        const isActive = phase.status === "active"

        return (
          <div key={phase.id} className="relative flex gap-3">
            {/* Timeline line + dot */}
            <div className="flex flex-col items-center">
              <div className="relative z-10 flex size-5 items-center justify-center rounded-full">
                {isCompleted ? (
                  <CheckCircle2 className="size-5 text-emerald-500" />
                ) : isActive ? (
                  <div className="flex size-5 items-center justify-center rounded-full border-2 border-primary bg-primary/10">
                    <div className="size-2 rounded-full bg-primary animate-pulse" />
                  </div>
                ) : (
                  <Circle className="size-5 text-muted-foreground/30" />
                )}
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "w-px flex-1 min-h-[20px]",
                    isCompleted ? "bg-emerald-200" : "bg-border"
                  )}
                />
              )}
            </div>

            {/* Content */}
            <div className={cn("pb-5", isLast && "pb-0")}>
              <div className="flex items-center gap-2 mb-0.5">
                <span
                  className={cn(
                    "text-[13px] font-medium leading-none",
                    isCompleted
                      ? "text-foreground"
                      : isActive
                        ? "text-primary"
                        : "text-muted-foreground/50"
                  )}
                >
                  {phase.name}
                </span>
                <span className="text-[11px] text-muted-foreground/50 font-mono">
                  {phase.version}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground/60">
                {isCompleted && phase.completedAt && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" />
                    {new Date(phase.completedAt).toLocaleDateString("zh-CN", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                )}
                <span
                  className={cn(
                    "text-[11px] font-medium",
                    isCompleted && "text-emerald-600",
                    isActive && "text-primary",
                    phase.status === "planned" && "text-muted-foreground/40"
                  )}
                >
                  {isCompleted ? "已完成" : isActive ? "进行中" : "计划中"}
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
