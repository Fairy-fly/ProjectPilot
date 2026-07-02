"use client"

import { useState, useMemo } from "react"
import { Search, FolderKanban, Plus, X, Trash2 } from "lucide-react"
import { PageHeading } from "@/components/page-heading"
import { ProjectCard } from "@/components/project-card"
import { FilterChip } from "@/components/filter-chip"
import { EmptyState } from "@/components/empty-state"
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container"
import { useLocalProjects } from "@/hooks/use-local-store"
import type { Project, ProjectStatus, RiskLevel } from "@/lib/types"

const statusFilters: { label: string; value: ProjectStatus | "all" }[] = [
  { label: "全部", value: "all" }, { label: "活跃", value: "active" }, { label: "暂停", value: "paused" }, { label: "已完成", value: "completed" }, { label: "已归档", value: "archived" },
]

const defaultPhases = [{ id: "", name: "初始阶段", version: "v0.1", status: "active" as const }]

export default function ProjectsPage() {
  const { projects, add, update, remove } = useLocalProjects()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "all">("all")
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  // Form state
  const [form, setForm] = useState({
    name: "", description: "", status: "active" as ProjectStatus,
    currentPhase: "", currentVersion: "", currentTag: "", branch: "",
    progress: 0, riskLevel: "medium" as RiskLevel, nextAction: "",
  })

  const filtered = useMemo(() => {
    let list = projects
    if (statusFilter !== "all") list = list.filter((p) => p.status === statusFilter)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.currentPhase.toLowerCase().includes(q))
    }
    return list
  }, [projects, searchQuery, statusFilter])

  const counts = useMemo(() => {
    const r: Record<string, number> = { all: projects.length }
    for (const s of ["active", "paused", "completed", "archived"] as ProjectStatus[]) r[s] = projects.filter((p) => p.status === s).length
    return r
  }, [projects])

  const openNew = () => {
    setEditingId(null)
    setForm({ name: "", description: "", status: "active", currentPhase: "", currentVersion: "", currentTag: "", branch: "", progress: 0, riskLevel: "medium", nextAction: "" })
    setShowForm(true)
  }

  const openEdit = (p: Project) => {
    setEditingId(p.id)
    setForm({ name: p.name, description: p.description, status: p.status, currentPhase: p.currentPhase, currentVersion: p.currentVersion, currentTag: p.currentTag, branch: p.branch, progress: p.progress, riskLevel: p.riskLevel, nextAction: p.nextAction })
    setShowForm(true)
  }

  const handleSave = () => {
    if (!form.name.trim()) return
    if (editingId) {
      update(editingId, form)
    } else {
      add({ ...form, phases: defaultPhases })
    }
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    remove(id)
    setConfirmDelete(null)
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="项目舰队"
        description="管理 AI 开发项目的阶段、分支、风险与发布状态"
        actions={
          <button onClick={openNew} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-[13px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
            <Plus className="size-3.5" />新建
          </button>
        }
      />

      <div className="flex flex-col gap-3">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground/40" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="筛选项目..." className="w-full rounded-lg border border-border bg-card pl-9 pr-4 py-2 text-[13px] text-foreground placeholder:text-muted-foreground/40 outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/10" />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {statusFilters.map((f) => (<FilterChip key={f.value} label={f.label} count={counts[f.value]} isSelected={statusFilter === f.value} onClick={() => setStatusFilter(f.value)} />))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <StaggerContainer delay={0.05}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <StaggerItem key={project.id}>
                <div className="relative group/proj">
                  <ProjectCard project={project} />
                  {/* Hover actions */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover/proj:opacity-100 transition-opacity flex gap-1">
                    <button onClick={(e) => { e.preventDefault(); openEdit(project) }} className="size-7 flex items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted transition-all text-[11px]">编辑</button>
                    <button onClick={(e) => { e.preventDefault(); setConfirmDelete(project.id) }} className="size-7 flex items-center justify-center rounded-md border border-rose-200 bg-card text-rose-500 hover:bg-rose-50 transition-all"><Trash2 className="size-3" /></button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      ) : (
        <EmptyState icon={FolderKanban} title="未找到匹配项目" description={searchQuery.trim() ? `未找到匹配 "${searchQuery}" 的项目` : "当前筛选下无项目，点击「新建」创建"} />
      )}

      {/* Form overlay */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/20 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-sm" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[15px] font-semibold text-foreground">{editingId ? "编辑项目" : "新建项目"}</h3>
              <button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-foreground"><X className="size-4" /></button>
            </div>
            <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="项目名称" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
              <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="描述" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
              <div className="grid grid-cols-2 gap-3">
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as ProjectStatus })} className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none">
                  <option value="active">活跃</option><option value="paused">暂停</option><option value="completed">已完成</option><option value="archived">已归档</option>
                </select>
                <select value={form.riskLevel} onChange={(e) => setForm({ ...form, riskLevel: e.target.value as RiskLevel })} className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none">
                  <option value="low">低风险</option><option value="medium">中风险</option><option value="high">高风险</option><option value="critical">严重</option>
                </select>
              </div>
              <input value={form.currentPhase} onChange={(e) => setForm({ ...form, currentPhase: e.target.value })} placeholder="当前阶段" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
              <div className="grid grid-cols-2 gap-3">
                <input value={form.currentVersion} onChange={(e) => setForm({ ...form, currentVersion: e.target.value })} placeholder="当前版本" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
                <input value={form.currentTag} onChange={(e) => setForm({ ...form, currentTag: e.target.value })} placeholder="当前 Tag" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
              </div>
              <input value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} placeholder="分支名" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-muted-foreground w-12">进度</span>
                <input type="range" min={0} max={100} value={form.progress} onChange={(e) => setForm({ ...form, progress: Number(e.target.value) })} className="flex-1" />
                <span className="text-[12px] font-mono tabular-nums w-10 text-right">{form.progress}%</span>
              </div>
              <input value={form.nextAction} onChange={(e) => setForm({ ...form, nextAction: e.target.value })} placeholder="下一步动作" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
            </div>
            <div className="flex items-center gap-3 mt-5">
              <button onClick={handleSave} className="flex-1 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-[13px] font-medium hover:bg-primary/90 transition-all">保存</button>
              <button onClick={() => setShowForm(false)} className="rounded-lg border border-border px-4 py-2 text-[13px] text-muted-foreground hover:bg-muted transition-all">取消</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm" onClick={() => setConfirmDelete(null)}>
          <div className="w-80 rounded-xl border border-border bg-card p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[14px] font-semibold text-foreground mb-2">确认删除</h3>
            <p className="text-[12px] text-muted-foreground mb-4">删除后无法恢复，确定要删除此项目？</p>
            <div className="flex items-center gap-3">
              <button onClick={() => handleDelete(confirmDelete)} className="flex-1 rounded-lg bg-rose-500 text-white px-4 py-2 text-[13px] font-medium hover:bg-rose-600 transition-all">删除</button>
              <button onClick={() => setConfirmDelete(null)} className="flex-1 rounded-lg border border-border px-4 py-2 text-[13px] text-muted-foreground hover:bg-muted transition-all">取消</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
