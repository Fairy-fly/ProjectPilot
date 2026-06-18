import { Settings, Database, Sliders, GitBranch, Palette } from "lucide-react"
import { PageHeading } from "@/components/page-heading"

const comingFeatures = [
  {
    icon: Database,
    title: "本地持久化",
    desc: "SQLite / 文件存储项目与 Prompt 数据",
    version: "v0.2",
  },
  {
    icon: Sliders,
    title: "Agent 偏好",
    desc: "默认 Agent 模式、模型选择、超时配置",
    version: "v0.2",
  },
  {
    icon: GitBranch,
    title: "Git 工作流默认项",
    desc: "分支命名规范、PR 模板、Commit 风格",
    version: "v0.3",
  },
  {
    icon: Palette,
    title: "UI 风格画像",
    desc: "主题、密度与视觉偏好预设",
    version: "v0.3",
  },
]

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="设置"
        description="项目偏好与 Agent 配置"
      />

      {/* Roadmap empty state */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-muted">
            <Settings className="size-4 text-muted-foreground/60" />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-foreground">
              设置暂未开放
            </h3>
            <p className="text-[12px] text-muted-foreground">
              以下功能将在后续版本中实现
            </p>
          </div>
        </div>

        {/* Feature roadmap cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {comingFeatures.map((feat) => {
            const Icon = feat.icon
            return (
              <div
                key={feat.title}
                className="flex items-start gap-3 rounded-lg border border-border/60 bg-muted/20 px-4 py-3 transition-colors hover:bg-muted/40"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-card border border-border">
                  <Icon className="size-4 text-muted-foreground/50" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-medium text-foreground">
                      {feat.title}
                    </span>
                    <span className="inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold font-mono bg-primary/10 text-primary">
                      {feat.version}
                    </span>
                  </div>
                  <p className="text-[12px] text-muted-foreground leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
