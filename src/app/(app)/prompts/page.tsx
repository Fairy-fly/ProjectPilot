"use client"

import { useState, useMemo } from "react"
import { MessageSquareText, Plus, Terminal, X, Star } from "lucide-react"
import { PageHeading } from "@/components/page-heading"
import { PromptCard } from "@/components/prompt-card"
import { FilterChip } from "@/components/filter-chip"
import { EmptyState } from "@/components/empty-state"
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container"
import { useLocalPrompts, useLocalProjects } from "@/hooks/use-local-store"
import type { PromptCategory, PromptRecord } from "@/lib/types"

const categoryLabels: Record<PromptCategory, string> = { feature: "FEAT", bugfix: "FIX", "ui-polish": "UI", docs: "DOCS", git: "GIT", review: "REV" }
const categoryFilters: { label: string; value: PromptCategory | "all" }[] = [
  { label: "全部", value: "all" },
  ...(Object.entries(categoryLabels) as [PromptCategory, string][]).map(([value, label]) => ({ label, value })),
]

const emptyPrompt = { title: "", category: "feature" as PromptCategory, rating: 3, relatedProjectId: "", relatedProjectName: "", reuseSuggestion: "", isFavorite: false, usageCount: 0 }

export default function PromptsPage() {
  const { prompts, add, update, remove, toggleFav } = useLocalPrompts()
  const { projects } = useLocalProjects()
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<PromptCategory | "all">("all")
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [form, setForm] = useState(emptyPrompt)

  const filtered = useMemo(() => {
    let list = prompts
    if (categoryFilter !== "all") list = list.filter((p) => p.category === categoryFilter)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter((p) => p.title.toLowerCase().includes(q) || p.reuseSuggestion.toLowerCase().includes(q) || p.relatedProjectName.toLowerCase().includes(q))
    }
    return list
  }, [prompts, searchQuery, categoryFilter])

  const counts = useMemo(() => {
    const r: Record<string, number> = { all: prompts.length }
    for (const cat of Object.keys(categoryLabels) as PromptCategory[]) r[cat] = prompts.filter((p) => p.category === cat).length
    return r
  }, [prompts])

  const openNew = () => { setEditingId(null); setForm(emptyPrompt); setShowForm(true) }
  const openEdit = (p: PromptRecord) => { setEditingId(p.id); setForm({ title: p.title, category: p.category, rating: p.rating, relatedProjectId: p.relatedProjectId, relatedProjectName: p.relatedProjectName, reuseSuggestion: p.reuseSuggestion, isFavorite: p.isFavorite, usageCount: p.usageCount }); setShowForm(true) }

  const handleSave = () => {
    if (!form.title.trim()) return
    if (editingId) { update(editingId, form) } else { add(form) }
    setShowForm(false)
  }

  const handleDelete = (id: string) => { remove(id); setConfirmDelete(null) }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="指令资产库" description="保存和复用 Claude Code / Codex 开发指令，记录评分与复用价值"
        actions={<button onClick={openNew} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-[13px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all"><Plus className="size-3.5" />新建</button>}
      />
      <div className="flex flex-col gap-3">
        <div className="relative max-w-md">
          <Terminal className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground/40" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="搜索指令..." className="w-full rounded-lg border border-border bg-card pl-9 pr-4 py-2 text-[13px] text-foreground placeholder:text-muted-foreground/40 outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/10" />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">{categoryFilters.map((f) => (<FilterChip key={f.value} label={f.label} count={counts[f.value]} isSelected={categoryFilter === f.value} onClick={() => setCategoryFilter(f.value)} />))}</div>
      </div>
      {filtered.length > 0 ? (
        <StaggerContainer delay={0.05}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((prompt) => (
              <StaggerItem key={prompt.id}>
                <PromptCard
                  prompt={prompt}
                  onEdit={openEdit}
                  onDelete={setConfirmDelete}
                  onToggleFavorite={toggleFav}
                />
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      ) : (
        <EmptyState icon={MessageSquareText} title="未找到匹配指令" description={searchQuery.trim() ? `未找到匹配 "${searchQuery}" 的指令` : "当前筛选下无指令，点击「新建」创建"} />
      )}

      {/* Form overlay */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] bg-black/20 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-sm" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5"><h3 className="text-[15px] font-semibold text-foreground">{editingId ? "编辑指令" : "新建指令"}</h3><button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-foreground"><X className="size-4" /></button></div>
            <div className="flex flex-col gap-3">
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="指令标题" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
              <div className="grid grid-cols-2 gap-3">
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as PromptCategory })} className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none">
                  {Object.entries(categoryLabels).map(([k, v]) => (<option key={k} value={k}>{v}</option>))}
                </select>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-muted-foreground">评分</span>
                  {[1, 2, 3, 4, 5].map((n) => (<button key={n} onClick={() => setForm({ ...form, rating: n })}><Star className={`size-4 ${n <= form.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} /></button>))}
                </div>
              </div>
              <select value={form.relatedProjectId} onChange={(e) => { const p = projects.find((x) => x.id === e.target.value); setForm({ ...form, relatedProjectId: e.target.value, relatedProjectName: p?.name || "" }) }} className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none">
                <option value="">选择关联项目...</option>
                {projects.map((p) => (<option key={p.id} value={p.id}>{p.name}</option>))}
              </select>
              <input value={form.reuseSuggestion} onChange={(e) => setForm({ ...form, reuseSuggestion: e.target.value })} placeholder="复用建议" className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-[13px] outline-none focus:border-primary/30" />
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
            <h3 className="text-[14px] font-semibold text-foreground mb-2">确认删除</h3><p className="text-[12px] text-muted-foreground mb-4">删除后无法恢复，确定要删除此指令？</p>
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
