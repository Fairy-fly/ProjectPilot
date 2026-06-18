"use client"

import { useParams } from "next/navigation"
import { ArrowLeft, GitBranch, Tag, AlertTriangle, CheckCircle2, Clock } from "lucide-react"
import Link from "next/link"
import { PageHeading } from "@/components/page-heading"
import { StatusBadge, RiskBadge } from "@/components/status-badge"
import { VersionTimeline } from "@/components/version-timeline"
import { EmptyState } from "@/components/empty-state"
import { MotionCard } from "@/components/motion/motion-card"
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container"
import { ControlStack, ControlStackPanel } from "@/components/motion/control-stack"
import { getProjectById, getPromptsByProjectId, mockSuggestions } from "@/lib/mock-data"

export default function ProjectDetailPage() {
  const params = useParams()
  const project = getProjectById(params.id as string)

  if (!project) {
    return (
      <EmptyState
        icon={AlertTriangle}
        title="项目未找到"
        description="该项目可能已被移除或 ID 不正确"
        action={
          <Link href="/projects" className="inline-flex items-center gap-1.5 rounded-[10px] border border-border bg-card px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground">
            <ArrowLeft className="size-3.5" /> 返回项目舰队
          </Link>
        }
      />
    )
  }

  const relatedPrompts = getPromptsByProjectId(project.id)
  const projectSuggestions = mockSuggestions.filter((s) => s.projectId === project.id)
  const completedPhases = project.phases.filter((p) => p.status === "completed").length

  return (
    <div className="flex flex-col gap-6">
      {/* Back */}
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground hover:text-foreground transition-colors w-fit">
        <ArrowLeft className="size-3" /> 返回项目舰队
      </Link>

      <PageHeading title={project.name} description={project.description} />

      {/* ═══ Main + Context ═══ */}
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* ═══ Main Column ═══ */}
        <div className="flex flex-1 flex-col gap-5 min-w-0">
          <StaggerContainer delay={0.04}>
            {/* Project Mission */}
            <StaggerItem>
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-muted/30">
                  <span className="text-[11px] font-semibold text-foreground/65">项目任务数据</span>
                </div>
                <div className="p-4 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                  <div className="flex flex-col gap-1"><span className="text-[10px] text-muted-foreground/45">状态</span><StatusBadge status={project.status} /></div>
                  <div className="flex flex-col gap-1"><span className="text-[10px] text-muted-foreground/45">风险</span><RiskBadge level={project.riskLevel} /></div>
                  <div className="flex flex-col gap-1"><span className="text-[10px] text-muted-foreground/45">版本</span><span className="inline-flex items-center gap-1.5 text-foreground font-semibold font-mono text-[13px]"><Tag className="size-3 text-muted-foreground" />{project.currentVersion}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-[10px] text-muted-foreground/45">分支</span><span className="inline-flex items-center gap-1.5 text-foreground font-semibold font-mono text-[13px]"><GitBranch className="size-3 text-muted-foreground" />{project.branch}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-[10px] text-muted-foreground/45">阶段</span><span className="text-foreground font-medium text-[13px]">{project.currentPhase}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-[10px] text-muted-foreground/45">进度</span><span className="text-foreground font-semibold font-mono tabular-nums text-[13px]">{project.progress}% · {completedPhases}/{project.phases.length}</span></div>
                </div>
              </div>
            </StaggerItem>

            {/* Timeline */}
            <StaggerItem>
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-muted/30">
                  <span className="text-[11px] font-semibold text-foreground/65">开发时间线</span>
                </div>
                <div className="p-4"><VersionTimeline phases={project.phases} /></div>
              </div>
            </StaggerItem>

            {/* Current Cycle */}
            <StaggerItem>
              <MotionCard hover="lift">
                <div className="rounded-xl border border-primary/20 bg-accent/15 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="size-3.5 text-primary" />
                    <span className="text-[11px] font-semibold text-accent-foreground">当前周期</span>
                  </div>
                  <p className="text-[13px] text-foreground/80 leading-relaxed mb-2">{project.nextAction}</p>
                  <div className="flex items-center gap-4 text-[11px] font-mono">
                    <span className="text-muted-foreground">Updated {new Date(project.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-600"><CheckCircle2 className="size-3" />校验通过</span>
                  </div>
                </div>
              </MotionCard>
            </StaggerItem>
          </StaggerContainer>
        </div>

        {/* ═══ Context Panel ═══ */}
        <ControlStack>
          {/* Branch Status */}
          <ControlStackPanel>
            <h3 className="text-[11px] font-semibold text-foreground/65 mb-3">分支状态</h3>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2"><span className="text-[11px] text-muted-foreground">分支</span><span className="text-[11px] font-semibold text-foreground font-mono">{project.branch}</span></div>
              <div className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2"><span className="text-[11px] text-muted-foreground">tag</span><span className="text-[11px] font-semibold text-foreground font-mono">{project.currentTag}</span></div>
              <div className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2"><span className="text-[11px] text-muted-foreground">落后</span><span className="text-[11px] font-semibold text-emerald-600 font-mono">0 commits</span></div>
            </div>
          </ControlStackPanel>

          {/* Release Readiness */}
          <ControlStackPanel>
            <h3 className="text-[11px] font-semibold text-foreground/65 mb-3">发布就绪度</h3>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[24px] font-semibold text-foreground font-mono tabular-nums">{project.progress}%</span>
                <span className={`text-[11px] font-semibold ${project.progress >= 80 ? "text-emerald-600" : project.progress >= 40 ? "text-amber-500" : "text-rose-500"}`}>
                  {project.progress >= 80 ? "即将就绪" : project.progress >= 40 ? "进行中" : "早期"}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${project.progress}%` }} /></div>
            </div>
          </ControlStackPanel>

          {/* Risk Signals */}
          <ControlStackPanel>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-foreground/65 mb-3"><AlertTriangle className="size-3 text-amber-500" />风险信号</h3>
            {projectSuggestions.length > 0 ? (
              <div className="flex flex-col gap-2">
                {projectSuggestions.map((s) => (
                  <div key={s.id} className="rounded-lg border border-border/50 bg-muted/20 px-3 py-2">
                    <p className="text-[11px] text-foreground/70 leading-relaxed">{s.action}</p>
                    <span className={`mt-1 inline-block text-[10px] font-semibold font-mono ${s.priority === "high" ? "text-rose-500" : s.priority === "medium" ? "text-amber-500" : "text-muted-foreground"}`}>{s.priority.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            ) : <p className="text-[11px] text-muted-foreground">暂无活跃信号</p>}
          </ControlStackPanel>

          {/* Command Assets */}
          <ControlStackPanel>
            <h3 className="text-[11px] font-semibold text-foreground/65 mb-3">关联指令 ({relatedPrompts.length})</h3>
            {relatedPrompts.length > 0 ? (
              <div className="flex flex-col gap-1.5">
                {relatedPrompts.map((p) => (
                  <div key={p.id} className="rounded-lg border border-border/50 px-3 py-2 text-[11px] hover:bg-muted/20 transition-colors cursor-pointer">
                    <p className="font-semibold text-foreground line-clamp-1">{p.title}</p>
                    <span className="text-muted-foreground">评分 {p.rating}/5</span>
                  </div>
                ))}
              </div>
            ) : <p className="text-[11px] text-muted-foreground">暂无关联指令</p>}
          </ControlStackPanel>
        </ControlStack>
      </div>
    </div>
  )
}
