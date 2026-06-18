"use client"

import { useMemo } from "react"
import { AlertTriangle, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react"
import { PageHeading } from "@/components/page-heading"
import { ChecklistGroupView } from "@/components/checklist"
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container"
import { mockChecklistItems, getChecklistGroups, mockSuggestions } from "@/lib/mock-data"
import type { ChecklistGroupType } from "@/lib/types"

export default function ChecklistsPage() {
  const groups = useMemo(() => getChecklistGroups(), [])

  const totalItems = mockChecklistItems.length
  const passedItems = mockChecklistItems.filter((i) => i.status === "passed").length
  const failedItems = mockChecklistItems.filter((i) => i.status === "failed").length
  const inProgressItems = mockChecklistItems.filter((i) => i.status === "in-progress").length
  const overallProgress = Math.round((passedItems / totalItems) * 100)

  const riskItems = mockChecklistItems.filter((i) => i.risk === "high" || i.risk === "critical")

  const riskByGroup = useMemo(() => {
    const result: Record<ChecklistGroupType, { total: number; risky: number }> = {
      functional: { total: 0, risky: 0 },
      ui: { total: 0, risky: 0 },
      git: { total: 0, risky: 0 },
      security: { total: 0, risky: 0 },
      release: { total: 0, risky: 0 },
    }
    for (const item of mockChecklistItems) {
      result[item.group].total++
      if (item.risk === "high" || item.risk === "critical") result[item.group].risky++
    }
    return result
  }, [])

  return (
    <div className="flex flex-col gap-7">
      <PageHeading
        title="验收关卡"
        description="按周期检查功能、UI、Git、安全与发布状态"
      />

      {/* ═══ Validation Pipeline Header ═══ */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[12px] font-semibold text-foreground/70">
            验收流水线
          </h3>
          <span className="text-[12px] font-semibold text-muted-foreground tabular-nums">
            {passedItems}/{totalItems} 项通过
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-700"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
          <span className="text-xl font-semibold text-foreground font-mono tabular-nums w-12 text-right">
            {overallProgress}%
          </span>
        </div>
        <div className="flex items-center gap-5 mt-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="size-3 text-emerald-500" />
            {passedItems} 通过
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-primary" />
            {inProgressItems} 进行中
          </span>
          <span className="inline-flex items-center gap-1.5">
            <AlertTriangle className="size-3 text-rose-500" />
            {failedItems} 失败
          </span>
          <span className="inline-flex items-center gap-1.5 ml-auto">
            <ShieldCheck className="size-3 text-emerald-500" />
            发布门禁：{overallProgress >= 80 ? "就绪" : "阻塞"}
          </span>
        </div>
      </div>

      {/* ═══ Checklist + Sidebar ═══ */}
      <div className="flex flex-col gap-7 lg:flex-row">
        <div className="flex flex-1 flex-col gap-7 min-w-0">
          <StaggerContainer delay={0.06}>
            {groups.map((group) => (
              <StaggerItem key={group.type}>
                <ChecklistGroupView
                  type={group.type}
                  label={group.label}
                  items={group.items}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Risk sidebar */}
        <aside className="flex w-full shrink-0 flex-col gap-4 lg:w-[272px]">
          {/* Risk Summary */}
          <div className="rounded-xl border border-border bg-card p-4">
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-foreground/70 mb-3">
              <AlertTriangle className="size-3 text-amber-500" />
              按关卡统计风险
            </h3>
            <div className="flex flex-col gap-2">
              {Object.entries(riskByGroup).map(([group, stats]) => (
                <div key={group} className="flex items-center justify-between rounded-lg bg-muted/20 px-3 py-2">
                  <span className="text-[11px] text-muted-foreground font-mono uppercase">{group}</span>
                  <span className={`text-[11px] font-semibold font-mono tabular-nums ${stats.risky > 0 ? "text-amber-500" : "text-muted-foreground"}`}>
                    {stats.risky}/{stats.total}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* High Risk Signals */}
          {riskItems.length > 0 && (
            <div className="rounded-xl border border-rose-100 bg-rose-50/40 p-4">
              <h3 className="flex items-center gap-2 text-[11px] font-semibold text-rose-600 mb-3">
                <AlertTriangle className="size-3" />
                高风险信号
              </h3>
              <div className="flex flex-col gap-2">
                {riskItems.map((item) => (
                  <div key={item.id} className="rounded-lg border border-rose-100 bg-white/60 px-3 py-2">
                    <p className="text-[11px] font-semibold text-foreground leading-snug">{item.title}</p>
                    <span className="mt-0.5 inline-block text-[10px] font-semibold text-rose-500 font-mono uppercase">
                      {item.risk}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Suggested Actions */}
          <div className="rounded-xl border border-border bg-card p-4">
            <h3 className="flex items-center gap-2 text-[11px] font-semibold text-foreground/70 mb-3">
              <ArrowRight className="size-3 text-primary" />
              建议动作
            </h3>
            <div className="flex flex-col gap-2">
              {mockSuggestions.slice(0, 3).map((s) => (
                <div key={s.id} className="rounded-lg border border-border/50 px-3 py-2">
                  <p className="text-[11px] text-foreground/70 leading-relaxed">{s.action}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
