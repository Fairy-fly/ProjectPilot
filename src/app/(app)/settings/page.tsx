"use client"

import { useState, useRef } from "react"
import { Download, Trash2, RotateCcw, Database, Sliders, GitBranch, Palette, Check } from "lucide-react"
import { PageHeading } from "@/components/page-heading"
import { useLocalSettings } from "@/hooks/use-local-store"
import { restoreDefaultData } from "@/lib/storage"

export default function SettingsPage() {
  const { settings, mounted, update, exportData, resetData, restoreDefaults } = useLocalSettings()
  const [confirmReset, setConfirmReset] = useState(false)
  const [saved, setSaved] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleExport = () => {
    const json = exportData()
    const blob = new Blob([json], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `project-pilot-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleReset = () => {
    if (!confirmReset) { setConfirmReset(true); return }
    resetData()
    setConfirmReset(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
    window.location.reload()
  }

  const handleRestore = () => {
    restoreDefaults()
    restoreDefaultData()
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
    window.location.reload()
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string)
        if (data.projects) localStorage.setItem("pp_projects", JSON.stringify(data.projects))
        if (data.prompts) localStorage.setItem("pp_prompts", JSON.stringify(data.prompts))
        if (data.checklists) localStorage.setItem("pp_checklists", JSON.stringify(data.checklists))
        if (data.settings) localStorage.setItem("pp_settings", JSON.stringify(data.settings))
        setSaved(true)
        setTimeout(() => setSaved(false), 1500)
        window.location.reload()
      } catch { /* ignore invalid JSON */ }
    }
    reader.readAsText(file)
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="设置" description="本地偏好与数据管理" />

      {!mounted ? (
        /* Skeleton while loading from localStorage */
        <div className="flex flex-col gap-5">
          <div className="rounded-xl border border-border bg-card p-5 animate-pulse">
            <div className="h-4 w-20 bg-muted rounded mb-4" />
            <div className="grid grid-cols-2 gap-5">
              <div className="h-8 bg-muted rounded-lg" />
              <div className="h-8 bg-muted rounded-lg" />
              <div className="h-8 bg-muted rounded-lg" />
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 animate-pulse">
            <div className="h-4 w-20 bg-muted rounded mb-4" />
            <div className="flex gap-3">
              <div className="h-9 w-32 bg-muted rounded-lg" />
              <div className="h-9 w-32 bg-muted rounded-lg" />
              <div className="h-9 w-32 bg-muted rounded-lg" />
            </div>
          </div>
        </div>
      ) : (
        <>

      {/* Agent & Tech Stack */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-[13px] font-semibold text-foreground mb-4 flex items-center gap-2"><Sliders className="size-4 text-muted-foreground" />默认配置</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Default Agent */}
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-medium text-muted-foreground">默认 Agent</span>
            <div className="flex gap-1.5">
              {(["claude-code", "codex", "cursor"] as const).map((agent) => (
                <button
                  key={agent}
                  onClick={() => update({ defaultAgent: agent })}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all border ${
                    settings.defaultAgent === agent
                      ? "border-primary/30 bg-accent text-accent-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-border/70 hover:bg-muted/50"
                  }`}
                >
                  {agent === "claude-code" ? "Claude Code" : agent === "codex" ? "Codex" : "Cursor"}
                </button>
              ))}
            </div>
          </div>
          {/* Animation intensity */}
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-medium text-muted-foreground">动画强度</span>
            <div className="flex gap-1.5">
              {(["normal", "reduced"] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => update({ animationIntensity: level })}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all border ${
                    settings.animationIntensity === level
                      ? "border-primary/30 bg-accent text-accent-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-border/70 hover:bg-muted/50"
                  }`}
                >
                  {level === "normal" ? "正常" : "减弱"}
                </button>
              ))}
            </div>
          </div>
          {/* Show English labels */}
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-medium text-muted-foreground">技术标签显示</span>
            <div className="flex gap-1.5">
              <button
                onClick={() => update({ showEnglishLabels: false })}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all border ${
                  !settings.showEnglishLabels
                    ? "border-primary/30 bg-accent text-accent-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-border/70 hover:bg-muted/50"
                }`}
              >
                仅中文标签
              </button>
              <button
                onClick={() => update({ showEnglishLabels: true })}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all border ${
                  settings.showEnglishLabels
                    ? "border-primary/30 bg-accent text-accent-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-border/70 hover:bg-muted/50"
                }`}
              >
                显示英文标签
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-[13px] font-semibold text-foreground mb-4 flex items-center gap-2"><Database className="size-4 text-muted-foreground" />数据管理</h3>
        <div className="flex flex-wrap gap-3">
          <button onClick={handleExport} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-[13px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
            <Download className="size-4" />导出本地数据
          </button>
          <button onClick={() => fileInputRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-[13px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
            <Download className="size-4 rotate-180" />导入数据
          </button>
          <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
          <button onClick={handleRestore} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-[13px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
            <RotateCcw className="size-4" />恢复示例数据
          </button>
          <button
            onClick={handleReset}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-[13px] font-medium transition-all ${
              confirmReset
                ? "border-rose-300 bg-rose-50 text-rose-700"
                : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Trash2 className="size-4" />
            {confirmReset ? "确认重置？再次点击确认" : "重置本地数据"}
          </button>
        </div>
        {saved && (
          <p className="mt-3 text-[12px] text-emerald-600 flex items-center gap-1"><Check className="size-3" />操作完成</p>
        )}
      </div>

      {/* Coming features */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-[13px] font-semibold text-foreground mb-4 flex items-center gap-2"><Palette className="size-4 text-muted-foreground" />即将推出</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: Database, title: "本地持久化", desc: "SQLite / 文件存储", version: "v0.2" },
            { icon: Sliders, title: "Agent 偏好", desc: "默认 Agent 模式与超时配置", version: "v0.3" },
            { icon: GitBranch, title: "Git 工作流默认项", desc: "分支命名规范、PR 模板", version: "v0.4" },
            { icon: Palette, title: "UI 风格画像", desc: "主题与视觉偏好预设", version: "v0.4" },
          ].map((feat) => {
            const Icon = feat.icon
            return (
              <div key={feat.title} className="flex items-start gap-3 rounded-lg border border-border/60 bg-muted/20 px-4 py-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-card border border-border"><Icon className="size-4 text-muted-foreground/50" /></div>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2"><span className="text-[13px] font-medium text-foreground">{feat.title}</span><span className="inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold font-mono bg-primary/10 text-primary">{feat.version}</span></div>
                  <p className="text-[12px] text-muted-foreground">{feat.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      </>
      )}
    </div>
  )
}
