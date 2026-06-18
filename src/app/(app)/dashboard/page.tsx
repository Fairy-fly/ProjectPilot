import Link from "next/link"
import {
  FolderKanban,
  CheckCircle2,
  Tag,
  AlertTriangle,
  ArrowRight,
  GitBranch,
  Gauge,
} from "lucide-react"
import { StatCard } from "@/components/stat-card"
import { ProjectCard } from "@/components/project-card"
import { PromptCard } from "@/components/prompt-card"
import { RiskBadge } from "@/components/status-badge"
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container"
import { MotionCard } from "@/components/motion/motion-card"
import { ControlStack, ControlStackPanel } from "@/components/motion/control-stack"
import { mockProjects, mockStats, mockRiskAlerts, mockSuggestions, mockPrompts } from "@/lib/mock-data"

export default function DashboardPage() {
  const activeProjects = mockProjects.filter((p) => p.status === "active")
  const recentPrompts = mockPrompts.slice(0, 3)

  return (
    <div className="flex flex-col gap-6">
      {/* ═══ Mission Control Header ═══ */}
      <MotionCard hover="none">
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center gap-6 px-5 py-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                <Gauge className="size-4 text-primary" />
              </div>
              <div className="flex flex-col gap-0.5">
                <h2 className="text-[15px] font-semibold tracking-tight text-foreground leading-none">
                  Mission Control
                </h2>
                <span className="text-[11px] text-muted-foreground/60">
                  AI 开发驾驶舱 · 任务控制台
                </span>
              </div>
            </div>
            <div className="flex items-center gap-5 flex-wrap ml-auto">
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-semibold text-muted-foreground/40 font-mono uppercase tracking-widest">Cycle</span>
                <span className="text-[13px] font-semibold text-foreground font-mono">v0.1.2</span>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-semibold text-muted-foreground/40 font-mono uppercase tracking-widest">Branch</span>
                <span className="flex items-center gap-1.5 text-[13px] font-semibold text-foreground font-mono">
                  <GitBranch className="size-3 text-muted-foreground/50" />
                  v0.1-static-ui
                </span>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-semibold text-muted-foreground/40 font-mono uppercase tracking-widest">Agent</span>
                <span className="text-[13px] font-semibold text-foreground font-mono">Claude Code</span>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-semibold text-muted-foreground/40 font-mono uppercase tracking-widest">Validation</span>
                <span className="flex items-center gap-2 text-[13px] font-semibold text-emerald-600 font-mono">
                  <CheckCircle2 className="size-3" />
                  build · tsc · lint
                </span>
              </div>
            </div>
          </div>
        </div>
      </MotionCard>

      {/* ═══ Signal Strip ═══ */}
      <StaggerContainer delay={0.06}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StaggerItem>
            <StatCard label="活跃项目" value={mockStats[0].value} signal="ok" icon={FolderKanban} trendValue="2 个活跃" />
          </StaggerItem>
          <StaggerItem>
            <StatCard label="待验收项" value={mockStats[1].value} signal="warn" icon={CheckCircle2} trendValue={mockStats[1].trendValue} />
          </StaggerItem>
          <StaggerItem>
            <StatCard label="发布就绪度" value="62%" signal="neutral" icon={Tag} trendValue="v2.0.8 下一版" />
          </StaggerItem>
          <StaggerItem>
            <StatCard label="风险信号" value={mockStats[3].value} signal={Number(mockStats[3].value) > 2 ? "warn" : "ok"} icon={AlertTriangle} trendValue={mockStats[3].trendValue} />
          </StaggerItem>
        </div>
      </StaggerContainer>

      {/* ═══ Main Board + Control Stack ═══ */}
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* ═══ Active Mission Board (left) ═══ */}
        <div className="flex flex-1 flex-col gap-6 min-w-0">
          {/* Active Missions */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-[14px] font-semibold tracking-tight text-foreground">
                <FolderKanban className="size-4 text-muted-foreground/50" />
                活跃任务
              </h2>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                查看全部 <ArrowRight className="size-3" />
              </Link>
            </div>
            <StaggerContainer delay={0.1}>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {activeProjects.map((project) => (
                  <StaggerItem key={project.id}>
                    <ProjectCard project={project} />
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </section>

          {/* Command Assets */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-[14px] font-semibold tracking-tight text-foreground">
                <Tag className="size-4 text-muted-foreground/50" />
                指令资产
              </h2>
              <Link
                href="/prompts"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                查看全部 <ArrowRight className="size-3" />
              </Link>
            </div>
            <StaggerContainer delay={0.16}>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {recentPrompts.map((prompt) => (
                  <StaggerItem key={prompt.id}>
                    <PromptCard prompt={prompt} />
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </section>
        </div>

        {/* ═══ Control Stack (right, sticky) ═══ */}
        <ControlStack>
          {/* Risk Queue */}
          <ControlStackPanel>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-foreground/70 mb-1 font-mono uppercase tracking-wider">
              <AlertTriangle className="size-3 text-amber-500" />
              Risk Queue
            </h3>
            <p className="text-[10px] text-muted-foreground/50 mb-3">风险队列</p>
            <div className="flex flex-col gap-2">
              {mockRiskAlerts.map((alert) => (
                <div key={alert.id} className="flex flex-col gap-1 rounded-lg border border-border/50 bg-muted/20 px-3 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-foreground font-mono">{alert.projectName}</span>
                    <RiskBadge level={alert.level} />
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{alert.message}</p>
                </div>
              ))}
            </div>
          </ControlStackPanel>

          {/* Next Actions */}
          <ControlStackPanel>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-foreground/70 mb-1 font-mono uppercase tracking-wider">
              <ArrowRight className="size-3 text-primary" />
              Next Actions
            </h3>
            <p className="text-[10px] text-muted-foreground/50 mb-3">下一步动作</p>
            <div className="flex flex-col gap-2">
              {mockSuggestions.map((s) => (
                <div key={s.id} className="flex flex-col gap-1 rounded-lg border border-border/50 bg-muted/20 px-3 py-2">
                  <span className="text-[11px] font-semibold text-foreground font-mono">{s.projectName}</span>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{s.action}</p>
                  <span className={`text-[10px] font-semibold font-mono ${s.priority === "high" ? "text-rose-500" : s.priority === "medium" ? "text-amber-500" : "text-muted-foreground"}`}>
                    {s.priority.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </ControlStackPanel>

          {/* Recent Tags */}
          <ControlStackPanel>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-foreground/70 mb-3">
              <Tag className="size-3 text-muted-foreground" />
              最近标签
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {["v2.0.7", "v2.0.8", "v0.1.0", "v0.2.0-prototype", "v1.7.2"].map((tag) => (
                <span key={tag} className="inline-flex items-center rounded-md border border-border bg-muted/30 px-2 py-0.5 text-[11px] font-mono text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </ControlStackPanel>

          {/* Agent Notes */}
          <ControlStackPanel>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-accent-foreground mb-2">
              Agent 备注
            </h3>
            <p className="text-[11px] text-foreground/65 leading-relaxed">
              v0.1.2 流式驾驶舱布局完成。Command Rail + 动效已集成。待提交审查。
            </p>
          </ControlStackPanel>
        </ControlStack>
      </div>
    </div>
  )
}
