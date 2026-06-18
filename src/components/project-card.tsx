import Link from "next/link"
import { ArrowRight, GitBranch, Tag, Circle, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { StatusBadge, RiskBadge } from "./status-badge"
import type { Project } from "@/lib/types"

interface ProjectCardProps {
  project: Project
  className?: string
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const progressColor =
    project.riskLevel === "critical" || project.riskLevel === "high"
      ? "bg-rose-500"
      : project.riskLevel === "medium"
        ? "bg-amber-500"
        : "bg-emerald-500"

  const completedPhases = project.phases.filter((p) => p.status === "completed").length
  const activePhase = project.phases.find((p) => p.status === "active")

  return (
    <Link
      href={`/projects/${project.id}`}
      className={cn(
        "group flex flex-col rounded-xl border border-border bg-card transition-all duration-150",
        "hover:border-border/70",
        className
      )}
    >
      {/* Top status strip */}
      <div className={cn("h-[3px] rounded-t-xl", progressColor)} />

      <div className="flex flex-col gap-3.5 p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-0.5 min-w-0">
            <h3 className="text-[14px] font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors truncate">
              {project.name}
            </h3>
            <p className="text-[12px] text-muted-foreground/70 leading-relaxed line-clamp-1">
              {project.description}
            </p>
          </div>
        </div>

        {/* Chips row: branch + tag + status */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/50 px-2 py-0.5 text-[10px] font-mono font-medium text-muted-foreground">
            <GitBranch className="size-2.5" />
            {project.branch}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/50 px-2 py-0.5 text-[10px] font-mono font-medium text-muted-foreground">
            <Tag className="size-2.5" />
            {project.currentTag}
          </span>
          <StatusBadge status={project.status} />
          <RiskBadge level={project.riskLevel} />
        </div>

        {/* Phase rail — mini timeline */}
        <div className="flex items-center gap-1">
          {project.phases.slice(0, 4).map((phase, i) => (
            <div key={phase.id} className="flex items-center gap-1">
              {phase.status === "completed" ? (
                <CheckCircle2 className="size-3 text-emerald-500" />
              ) : phase.status === "active" ? (
                <Circle className="size-3 text-primary fill-primary/15" />
              ) : (
                <Circle className="size-3 text-muted-foreground/20" />
              )}
              {i < Math.min(project.phases.length - 1, 3) && (
                <div
                  className={cn(
                    "w-4 h-px",
                    phase.status === "completed" ? "bg-emerald-300" : "bg-border"
                  )}
                />
              )}
            </div>
          ))}
          {project.phases.length > 4 && (
            <span className="text-[10px] text-muted-foreground/50 font-mono ml-0.5">
              +{project.phases.length - 4}
            </span>
          )}
        </div>

        {/* Progress + release readiness */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-muted-foreground/60 font-mono uppercase tracking-wider">
              {activePhase ? `Phase: ${activePhase.name}` : `${completedPhases}/${project.phases.length} phases`}
            </span>
            <span className="font-mono font-medium text-foreground tabular-nums">
              {project.progress}%
            </span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn("h-full rounded-full transition-all duration-500", progressColor)}
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        {/* Next action */}
        <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted/30 px-3 py-2">
          <ArrowRight className="size-3 shrink-0 text-muted-foreground/50" />
          <span className="text-[11px] text-muted-foreground leading-relaxed line-clamp-1 font-mono">
            {project.nextAction}
          </span>
        </div>
      </div>
    </Link>
  )
}
