"use client"

import { useState, useMemo } from "react"
import { Search, FolderKanban, Plus } from "lucide-react"
import { PageHeading } from "@/components/page-heading"
import { ProjectCard } from "@/components/project-card"
import { FilterChip } from "@/components/filter-chip"
import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container"
import { mockProjects } from "@/lib/mock-data"
import type { ProjectStatus } from "@/lib/types"

const statusFilters: { label: string; value: ProjectStatus | "all" }[] = [
  { label: "全部", value: "all" },
  { label: "活跃", value: "active" },
  { label: "暂停", value: "paused" },
  { label: "已完成", value: "completed" },
  { label: "已归档", value: "archived" },
]

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "all">("all")

  const filteredProjects = useMemo(() => {
    let projects = mockProjects
    if (statusFilter !== "all") projects = projects.filter((p) => p.status === statusFilter)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      projects = projects.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.currentPhase.toLowerCase().includes(q)
      )
    }
    return projects
  }, [searchQuery, statusFilter])

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: mockProjects.length }
    for (const s of ["active", "paused", "completed", "archived"] as ProjectStatus[]) {
      result[s] = mockProjects.filter((p) => p.status === s).length
    }
    return result
  }, [])

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="项目舰队"
        description="管理 AI 开发项目的阶段、分支、风险与发布状态"
        actions={
          <Button variant="outline" size="sm" disabled>
            <Plus className="size-3.5" /> 新建
          </Button>
        }
      />

      {/* Command search */}
      <div className="flex flex-col gap-3">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="筛选项目..."
            className="w-full rounded-lg border border-border bg-card pl-9 pr-4 py-2 text-[13px] text-foreground placeholder:text-muted-foreground/40 outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/10 font-mono"
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {statusFilters.map((f) => (
            <FilterChip key={f.value} label={f.label} count={counts[f.value]} isSelected={statusFilter === f.value} onClick={() => setStatusFilter(f.value)} />
          ))}
        </div>
      </div>

      {/* Fleet grid */}
      {filteredProjects.length > 0 ? (
        <StaggerContainer delay={0.05}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <StaggerItem key={project.id}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      ) : (
        <EmptyState icon={FolderKanban} title="未找到匹配项目" description={searchQuery.trim() ? `未找到匹配 "${searchQuery}" 的项目` : "当前筛选条件下没有项目"} />
      )}
    </div>
  )
}
