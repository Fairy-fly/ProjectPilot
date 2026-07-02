"use client"

import { useMemo } from "react"
import Link from "next/link"
import { FolderKanban, CheckCircle2, Tag, AlertTriangle, ArrowRight, GitBranch, Gauge } from "lucide-react"
import { StatCard } from "@/components/stat-card"
import { ProjectCard } from "@/components/project-card"
import { PromptCard } from "@/components/prompt-card"
import { RiskBadge } from "@/components/status-badge"
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container"
import { MotionCard } from "@/components/motion/motion-card"
import { ControlStack, ControlStackPanel } from "@/components/motion/control-stack"
import { useLocalProjects, useLocalPrompts, useLocalChecklists, getRiskAlerts, getSuggestions } from "@/hooks/use-local-store"

export default function DashboardPage() {
  const { projects } = useLocalProjects()
  const { prompts } = useLocalPrompts()
  const { items: checklistItems } = useLocalChecklists()

  const activeProjects = useMemo(() => projects.filter((p) => p.status === "active"), [projects])
  const recentPrompts = useMemo(() => prompts.slice(0, 3), [prompts])
  const pendingCheckpoints = useMemo(() => checklistItems.filter((i) => i.status !== "passed" && i.status !== "skipped").length, [checklistItems])
  const riskSignalsCount = useMemo(() => projects.filter((p) => p.riskLevel === "high" || p.riskLevel === "critical").length, [projects])
  const riskAlerts = useMemo(() => getRiskAlerts(), [])
  const suggestions = useMemo(() => getSuggestions(), [])

  return (
    <div className="flex flex-col gap-6">
      {/* Mission Control Header */}
      <MotionCard hover="none">
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center gap-6 px-5 py-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10"><Gauge className="size-4 text-primary" /></div>
              <div className="flex flex-col gap-0.5">
                <h2 className="text-[15px] font-semibold tracking-tight text-foreground leading-none">任务控制台</h2>
                <span className="text-[11px] text-muted-foreground/60">AI 开发驾驶舱 · v0.2.0</span>
              </div>
            </div>
            <div className="flex items-center gap-5 flex-wrap ml-auto">
              <div className="flex flex-col gap-0.5"><span className="text-[10px] font-semibold text-muted-foreground/40 font-mono uppercase tracking-widest">Cycle</span><span className="text-[13px] font-semibold text-foreground font-mono">v0.2.0</span></div>
              <div className="w-px h-8 bg-border" />
              <div className="flex flex-col gap-0.5"><span className="text-[10px] font-semibold text-muted-foreground/40 font-mono uppercase tracking-widest">Branch</span><span className="flex items-center gap-1.5 text-[13px] font-semibold text-foreground font-mono"><GitBranch className="size-3 text-muted-foreground/50" />v0.2-local-usable</span></div>
              <div className="w-px h-8 bg-border" />
              <div className="flex flex-col gap-0.5"><span className="text-[10px] font-semibold text-muted-foreground/40 font-mono uppercase tracking-widest">Agent</span><span className="text-[13px] font-semibold text-foreground font-mono">Claude Code</span></div>
              <div className="w-px h-8 bg-border" />
              <div className="flex flex-col gap-0.5"><span className="text-[10px] font-semibold text-muted-foreground/40 font-mono uppercase tracking-widest">Validation</span><span className="flex items-center gap-2 text-[13px] font-semibold text-emerald-600 font-mono"><CheckCircle2 className="size-3" />build · tsc · lint</span></div>
            </div>
          </div>
        </div>
      </MotionCard>

      {/* Signal Strip */}
      <StaggerContainer delay={0.06}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StaggerItem><StatCard label="活跃项目" value={activeProjects.length} signal="ok" icon={FolderKanban} trendValue={`${activeProjects.length} 个活跃`} /></StaggerItem>
          <StaggerItem><StatCard label="待验收项" value={pendingCheckpoints} signal={pendingCheckpoints > 5 ? "warn" : "ok"} icon={CheckCircle2} trendValue={pendingCheckpoints > 5 ? "需关注" : "正常"} /></StaggerItem>
          <StaggerItem><StatCard label="发布就绪度" value={`${projects.length > 0 ? Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length) : 0}%`} signal="neutral" icon={Tag} trendValue="项目均值" /></StaggerItem>
          <StaggerItem><StatCard label="风险信号" value={riskSignalsCount} signal={riskSignalsCount > 2 ? "warn" : "ok"} icon={AlertTriangle} trendValue={riskSignalsCount > 2 ? "需关注" : "正常"} /></StaggerItem>
        </div>
      </StaggerContainer>

      {/* Main Board + Control Stack */}
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="flex flex-1 flex-col gap-6 min-w-0">
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-[14px] font-semibold tracking-tight text-foreground"><FolderKanban className="size-4 text-muted-foreground/50" />活跃任务</h2>
              <Link href="/projects" className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors">查看全部 <ArrowRight className="size-3" /></Link>
            </div>
            <StaggerContainer delay={0.1}>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {activeProjects.map((project) => (<StaggerItem key={project.id}><ProjectCard project={project} /></StaggerItem>))}
                {activeProjects.length === 0 && (
                  <div className="col-span-2 rounded-xl border border-border bg-card p-8 text-center">
                    <p className="text-[13px] text-muted-foreground mb-3">暂无活跃项目</p>
                    <Link href="/projects" className="text-[12px] font-medium text-primary hover:underline">前往项目舰队创建</Link>
                  </div>
                )}
              </div>
            </StaggerContainer>
          </section>
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-[14px] font-semibold tracking-tight text-foreground"><Tag className="size-4 text-muted-foreground/50" />指令资产</h2>
              <Link href="/prompts" className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors">查看全部 <ArrowRight className="size-3" /></Link>
            </div>
            <StaggerContainer delay={0.16}>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {recentPrompts.map((prompt) => (<StaggerItem key={prompt.id}><PromptCard prompt={prompt} /></StaggerItem>))}
                {recentPrompts.length === 0 && (
                  <div className="col-span-3 rounded-xl border border-border bg-card p-8 text-center">
                    <p className="text-[12px] text-muted-foreground">暂无指令资产</p>
                  </div>
                )}
              </div>
            </StaggerContainer>
          </section>
        </div>

        <ControlStack>
          <ControlStackPanel>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-foreground/70 mb-1"><AlertTriangle className="size-3 text-amber-500" />风险队列</h3>
            <p className="text-[10px] text-muted-foreground/50 mb-3">风险队列</p>
            <div className="flex flex-col gap-2">
              {riskAlerts.map((alert) => (
                <div key={alert.id} className="flex flex-col gap-1 rounded-lg border border-border/50 bg-muted/20 px-3 py-2">
                  <div className="flex items-center justify-between"><span className="text-[11px] font-semibold text-foreground">{alert.projectName}</span><RiskBadge level={alert.level} /></div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{alert.message}</p>
                </div>
              ))}
            </div>
          </ControlStackPanel>
          <ControlStackPanel>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-foreground/70 mb-1"><ArrowRight className="size-3 text-primary" />下一步动作</h3>
            <p className="text-[10px] text-muted-foreground/50 mb-3">下一步动作</p>
            <div className="flex flex-col gap-2">
              {suggestions.map((s) => (<div key={s.id} className="flex flex-col gap-1 rounded-lg border border-border/50 bg-muted/20 px-3 py-2"><span className="text-[11px] font-semibold text-foreground">{s.projectName}</span><p className="text-[11px] text-muted-foreground leading-relaxed">{s.action}</p><span className={`text-[10px] font-semibold ${s.priority === "high" ? "text-rose-500" : s.priority === "medium" ? "text-amber-500" : "text-muted-foreground"}`}>{s.priority.toUpperCase()}</span></div>))}
            </div>
          </ControlStackPanel>
          <ControlStackPanel>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-foreground/70 mb-3"><Tag className="size-3 text-muted-foreground" />最近标签</h3>
            <div className="flex flex-wrap gap-1.5">
              {["v2.1.0", "v0.2.0", "v0.1.0", "v2.0.7", "v1.7.2"].map((tag) => (<span key={tag} className="inline-flex items-center rounded-md border border-border bg-muted/30 px-2 py-0.5 text-[11px] text-muted-foreground">{tag}</span>))}
            </div>
          </ControlStackPanel>
          <ControlStackPanel>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-accent-foreground mb-2">Agent 备注</h3>
            <p className="text-[11px] text-foreground/65 leading-relaxed">v0.2 localStorage 持久化进行中。项目/Prompt/Checklist 数据层已完成。</p>
          </ControlStackPanel>
        </ControlStack>
      </div>
    </div>
  )
}
