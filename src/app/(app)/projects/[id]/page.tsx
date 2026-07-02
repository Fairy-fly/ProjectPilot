"use client"

import { useState, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, GitBranch, Tag, AlertTriangle, CheckCircle2, Clock, Trash2 } from "lucide-react"
import Link from "next/link"
import { PageHeading } from "@/components/page-heading"
import { StatusBadge, RiskBadge } from "@/components/status-badge"
import { VersionTimeline } from "@/components/version-timeline"
import { EmptyState } from "@/components/empty-state"
import { MotionCard } from "@/components/motion/motion-card"
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container"
import { ControlStack, ControlStackPanel } from "@/components/motion/control-stack"
import { useLocalProjects, useLocalPrompts, getSuggestions } from "@/hooks/use-local-store"
import type { ProjectStatus, RiskLevel, ProjectPhase } from "@/lib/types"

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { projects, update, remove } = useLocalProjects()
  const { prompts } = useLocalPrompts()
  const allSuggestions = useMemo(() => getSuggestions(), [])

  // All state hooks — must be before any early return
  const [editing, setEditing] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const project = projects.find((p) => p.id === (params.id as string))

  // Initialize editForm from project (or fallback for type safety)
  const fallbackProject = useMemo(() => ({
    name: "", description: "", status: "active" as ProjectStatus,
    currentPhase: "", currentVersion: "", currentTag: "", branch: "",
    progress: 0, riskLevel: "medium" as RiskLevel, nextAction: "",
    phases: [] as ProjectPhase[],
  }), [])

  const [editForm, setEditForm] = useState(fallbackProject)

  if (!project) {
    return (
      <EmptyState icon={AlertTriangle} title="项目未找到" description="该项目可能已被移除或 ID 不正确"
        action={<Link href="/projects" className="inline-flex items-center gap-1.5 rounded-[10px] border border-border bg-card px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground"><ArrowLeft className="size-3.5" />返回项目舰队</Link>}
      />
    )
  }

  const relatedPrompts = prompts.filter((p) => p.relatedProjectId === project.id)
  const projectSuggestions = allSuggestions.filter((s) => s.projectId === project.id)
  const completedPhases = project.phases.filter((p) => p.status === "completed").length

  const handleDelete = () => { remove(project.id); router.push("/projects") }
  const handleSave = () => { update(project.id, editForm); setEditing(false) }

  if (editing) {
    return (
      <div className="flex flex-col gap-6 max-w-2xl">
        <Link href={`/projects/${project.id}`} onClick={(e) => { e.preventDefault(); setEditing(false) }} className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground hover:text-foreground transition-colors w-fit"><ArrowLeft className="size-3" />取消编辑</Link>
        <h2 className="text-[18px] font-semibold text-foreground">编辑项目</h2>
        <div className="flex flex-col gap-3">
          <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} placeholder="项目名称" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
          <input value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} placeholder="描述" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
          <div className="grid grid-cols-2 gap-3">
            <select value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value as ProjectStatus })} className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none"><option value="active">活跃</option><option value="paused">暂停</option><option value="completed">已完成</option><option value="archived">已归档</option></select>
            <select value={editForm.riskLevel} onChange={(e) => setEditForm({ ...editForm, riskLevel: e.target.value as RiskLevel })} className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none"><option value="low">低风险</option><option value="medium">中风险</option><option value="high">高风险</option><option value="critical">严重</option></select>
          </div>
          <input value={editForm.currentPhase} onChange={(e) => setEditForm({ ...editForm, currentPhase: e.target.value })} placeholder="当前阶段" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
          <div className="grid grid-cols-2 gap-3">
            <input value={editForm.currentVersion} onChange={(e) => setEditForm({ ...editForm, currentVersion: e.target.value })} placeholder="版本" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
            <input value={editForm.branch} onChange={(e) => setEditForm({ ...editForm, branch: e.target.value })} placeholder="分支" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
          </div>
          <div className="flex items-center gap-3"><span className="text-[12px] text-muted-foreground w-12">进度</span><input type="range" min={0} max={100} value={editForm.progress} onChange={(e) => setEditForm({ ...editForm, progress: Number(e.target.value) })} className="flex-1" /><span className="text-[12px] font-mono tabular-nums w-10 text-right">{editForm.progress}%</span></div>
          <input value={editForm.nextAction} onChange={(e) => setEditForm({ ...editForm, nextAction: e.target.value })} placeholder="下一步动作" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleSave} className="flex-1 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-[13px] font-medium hover:bg-primary/90 transition-all">保存</button>
          <button onClick={() => setEditing(false)} className="rounded-lg border border-border px-4 py-2 text-[13px] text-muted-foreground hover:bg-muted transition-all">取消</button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground hover:text-foreground transition-colors w-fit"><ArrowLeft className="size-3" />返回项目舰队</Link>
      <div className="flex items-start justify-between gap-4">
        <PageHeading title={project.name} description={project.description} />
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={() => { setEditForm(project); setEditing(true) }} className="rounded-lg border border-border px-3 py-1.5 text-[12px] text-muted-foreground hover:bg-muted hover:text-foreground transition-all">编辑</button>
          <button onClick={() => setConfirmDelete(true)} className="rounded-lg border border-rose-200 px-3 py-1.5 text-[12px] text-rose-500 hover:bg-rose-50 transition-all"><Trash2 className="size-3.5" /></button>
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="flex flex-1 flex-col gap-5 min-w-0">
          <StaggerContainer delay={0.04}>
            <StaggerItem>
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-muted/30"><span className="text-[11px] font-semibold text-foreground/65">项目任务数据</span></div>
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
            <StaggerItem>
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-muted/30"><span className="text-[11px] font-semibold text-foreground/65">开发时间线</span></div>
                <div className="p-4"><VersionTimeline phases={project.phases} /></div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <MotionCard hover="lift">
                <div className="rounded-xl border border-primary/20 bg-accent/15 p-4">
                  <div className="flex items-center gap-2 mb-2"><Clock className="size-3.5 text-primary" /><span className="text-[11px] font-semibold text-accent-foreground">当前周期</span></div>
                  <p className="text-[13px] text-foreground/80 leading-relaxed mb-2">{project.nextAction}</p>
                  <div className="flex items-center gap-4 text-[11px]"><span className="text-muted-foreground">更新于 {new Date(project.updatedAt).toLocaleDateString("zh-CN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span><span className="inline-flex items-center gap-1 text-emerald-600"><CheckCircle2 className="size-3" />校验通过</span></div>
                </div>
              </MotionCard>
            </StaggerItem>
          </StaggerContainer>
        </div>

        <ControlStack>
          <ControlStackPanel>
            <h3 className="text-[11px] font-semibold text-foreground/65 mb-3">分支状态</h3>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2"><span className="text-[11px] text-muted-foreground">分支</span><span className="text-[11px] font-semibold text-foreground font-mono">{project.branch}</span></div>
              <div className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2"><span className="text-[11px] text-muted-foreground">tag</span><span className="text-[11px] font-semibold text-foreground font-mono">{project.currentTag}</span></div>
              <div className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2"><span className="text-[11px] text-muted-foreground">落后</span><span className="text-[11px] font-semibold text-emerald-600 font-mono">0 commits</span></div>
            </div>
          </ControlStackPanel>
          <ControlStackPanel>
            <h3 className="text-[11px] font-semibold text-foreground/65 mb-3">发布就绪度</h3>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between"><span className="text-[24px] font-semibold text-foreground font-mono tabular-nums">{project.progress}%</span><span className={`text-[11px] font-semibold ${project.progress >= 80 ? "text-emerald-600" : project.progress >= 40 ? "text-amber-500" : "text-rose-500"}`}>{project.progress >= 80 ? "即将就绪" : project.progress >= 40 ? "进行中" : "早期"}</span></div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${project.progress}%` }} /></div>
            </div>
          </ControlStackPanel>
          <ControlStackPanel>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-foreground/65 mb-3"><AlertTriangle className="size-3 text-amber-500" />风险信号</h3>
            {projectSuggestions.length > 0 ? (
              <div className="flex flex-col gap-2">{projectSuggestions.map((s) => (<div key={s.id} className="rounded-lg border border-border/50 bg-muted/20 px-3 py-2"><p className="text-[11px] text-foreground/70 leading-relaxed">{s.action}</p><span className={`mt-1 inline-block text-[10px] font-semibold ${s.priority === "high" ? "text-rose-500" : s.priority === "medium" ? "text-amber-500" : "text-muted-foreground"}`}>{s.priority.toUpperCase()}</span></div>))}</div>
            ) : <p className="text-[11px] text-muted-foreground">暂无活跃信号</p>}
          </ControlStackPanel>
          <ControlStackPanel>
            <h3 className="text-[11px] font-semibold text-foreground/65 mb-3">关联指令 ({relatedPrompts.length})</h3>
            {relatedPrompts.length > 0 ? (
              <div className="flex flex-col gap-1.5">{relatedPrompts.map((p) => (<div key={p.id} className="rounded-lg border border-border/50 px-3 py-2 text-[11px] hover:bg-muted/20 transition-colors cursor-pointer"><p className="font-semibold text-foreground line-clamp-1">{p.title}</p><span className="text-muted-foreground">评分 {p.rating}/5</span></div>))}</div>
            ) : <p className="text-[11px] text-muted-foreground">暂无关联指令</p>}
          </ControlStackPanel>
        </ControlStack>
      </div>

      {/* Delete confirm */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm" onClick={() => setConfirmDelete(false)}>
          <div className="w-80 rounded-xl border border-border bg-card p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[14px] font-semibold text-foreground mb-2">确认删除</h3>
            <p className="text-[12px] text-muted-foreground mb-4">删除后无法恢复，确定要删除此项目？</p>
            <div className="flex items-center gap-3">
              <button onClick={handleDelete} className="flex-1 rounded-lg bg-rose-500 text-white px-4 py-2 text-[13px] font-medium hover:bg-rose-600 transition-all">删除</button>
              <button onClick={() => setConfirmDelete(false)} className="flex-1 rounded-lg border border-border px-4 py-2 text-[13px] text-muted-foreground hover:bg-muted transition-all">取消</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
