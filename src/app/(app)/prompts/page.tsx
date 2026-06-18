"use client"

import { useState, useMemo } from "react"
import { MessageSquareText, Plus, Terminal } from "lucide-react"
import { PageHeading } from "@/components/page-heading"
import { PromptCard } from "@/components/prompt-card"
import { FilterChip } from "@/components/filter-chip"
import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container"
import { mockPrompts } from "@/lib/mock-data"
import type { PromptCategory } from "@/lib/types"

const categoryLabels: Record<PromptCategory, string> = {
  feature: "FEAT",
  bugfix: "FIX",
  "ui-polish": "UI",
  docs: "DOCS",
  git: "GIT",
  review: "REV",
}

const categoryFilters: { label: string; value: PromptCategory | "all" }[] = [
  { label: "All", value: "all" },
  ...(Object.entries(categoryLabels) as [PromptCategory, string][]).map(
    ([value, label]) => ({ label, value })
  ),
]

export default function PromptsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<PromptCategory | "all">("all")

  const filteredPrompts = useMemo(() => {
    let prompts = mockPrompts
    if (categoryFilter !== "all") prompts = prompts.filter((p) => p.category === categoryFilter)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      prompts = prompts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.reuseSuggestion.toLowerCase().includes(q) ||
          p.relatedProjectName.toLowerCase().includes(q)
      )
    }
    return prompts
  }, [searchQuery, categoryFilter])

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: mockPrompts.length }
    for (const cat of Object.keys(categoryLabels) as PromptCategory[]) {
      result[cat] = mockPrompts.filter((p) => p.category === cat).length
    }
    return result
  }, [])

  return (
    <div className="flex flex-col gap-7">
      <PageHeading
        title="指令资产库"
        description="保存和复用 Claude Code / Codex 开发指令，记录评分与复用价值"
        actions={
          <Button variant="outline" size="sm" disabled>
            <Plus className="size-3.5" /> 新建
          </Button>
        }
      />

      {/* Command bar */}
      <div className="flex flex-col gap-3">
        <div className="relative max-w-md">
          <Terminal className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索指令..."
            className="w-full rounded-lg border border-border bg-card pl-9 pr-4 py-2 text-[13px] text-foreground placeholder:text-muted-foreground/40 outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/10 font-mono"
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {categoryFilters.map((f) => (
            <FilterChip
              key={f.value}
              label={f.label}
              count={counts[f.value]}
              isSelected={categoryFilter === f.value}
              onClick={() => setCategoryFilter(f.value)}
            />
          ))}
        </div>
      </div>

      {/* Command grid — compact, mixed */}
      {filteredPrompts.length > 0 ? (
        <StaggerContainer delay={0.05}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filteredPrompts.map((prompt) => (
              <StaggerItem key={prompt.id}>
                <PromptCard prompt={prompt} />
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      ) : (
        <EmptyState
          icon={MessageSquareText}
          title="未找到匹配指令"
          description={searchQuery.trim() ? `未找到匹配 "${searchQuery}" 的指令` : "当前筛选条件下没有指令"}
        />
      )}
    </div>
  )
}
