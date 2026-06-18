import type {
  Project,
  PromptRecord,
  ChecklistItem,
  ChecklistGroup,
  ChecklistGroupType,
  StatData,
  RiskAlert,
  NextStepSuggestion,
} from "./types"

// ─── Projects ───

export const mockProjects: Project[] = [
  {
    id: "proj-001",
    name: "UI Sense AI",
    description: "个人 UI 灵感采集、审美偏好学习、Agent 提示词生成平台",
    status: "active",
    currentPhase: "v2.0.7 — 中文展示标签治理",
    currentVersion: "v2.0.7",
    currentTag: "v2.0.7",
    branch: "v2.0.8-ui-copy-polish",
    progress: 85,
    riskLevel: "low",
    nextAction: "合并 PR #23，完成 UI 文案打磨后打 tag",
    repoUrl: "https://github.com/user/ui-sense-ai",
    updatedAt: "2026-06-18T10:30:00Z",
    phases: [
      { id: "ph-001", name: "MVP 核心功能", version: "v1.0", status: "completed", completedAt: "2026-03-15" },
      { id: "ph-002", name: "搜索过滤增强", version: "v1.1", status: "completed", completedAt: "2026-04-02" },
      { id: "ph-003", name: "AI 分析与审美记忆", version: "v1.4–v1.7", status: "completed", completedAt: "2026-05-20" },
      { id: "ph-004", name: "本地产品打磨", version: "v2.0", status: "completed", completedAt: "2026-06-10" },
      { id: "ph-005", name: "UI 文案与交互优化", version: "v2.0.7", status: "active" },
    ],
  },
  {
    id: "proj-002",
    name: "ProjectPilot",
    description: "AI 项目开发驾驶舱 — 管理 Claude Code / Codex 协同开发项目",
    status: "active",
    currentPhase: "v0.1 — 静态 UI 与 Mock 数据",
    currentVersion: "v0.1.0",
    currentTag: "—",
    branch: "v0.1-static-ui",
    progress: 25,
    riskLevel: "medium",
    nextAction: "完成 Dashboard 页面骨架，接入 shadcn/ui 组件",
    repoUrl: "https://github.com/user/project-pilot",
    updatedAt: "2026-06-18T09:00:00Z",
    phases: [
      { id: "ph-101", name: "项目脚手架与静态 UI", version: "v0.1", status: "active" },
      { id: "ph-102", name: "数据库与本地持久化", version: "v0.2", status: "planned" },
      { id: "ph-103", name: "Git 集成与版本追踪", version: "v0.3", status: "planned" },
    ],
  },
  {
    id: "proj-003",
    name: "ResumeFit",
    description: "AI 简历优化工具 — 基于 JD 匹配分析的简历定制引擎",
    status: "paused",
    currentPhase: "v0.2 — 原型验证暂停",
    currentVersion: "v0.2.0",
    currentTag: "v0.2.0-prototype",
    branch: "main",
    progress: 40,
    riskLevel: "high",
    nextAction: "需重新评估技术方案，等待 AI API 成本降低后继续",
    repoUrl: "https://github.com/user/resume-fit",
    updatedAt: "2026-06-01T14:00:00Z",
    phases: [
      { id: "ph-201", name: "原型与概念验证", version: "v0.1", status: "completed", completedAt: "2026-04-10" },
      { id: "ph-202", name: "核心匹配引擎", version: "v0.2", status: "completed", completedAt: "2026-05-15" },
      { id: "ph-203", name: "UX 打磨与发布", version: "v0.3", status: "planned" },
    ],
  },
]

// ─── Dashboard Stats ───

export const mockStats: StatData[] = [
  { label: "活跃项目", value: 2, icon: "FolderKanban" },
  { label: "待验收任务", value: 8, trend: "up", trendValue: "+2 本周", icon: "CheckCircle2" },
  { label: "最近发布", value: "v2.0.7", trend: "neutral", trendValue: "3 天前", icon: "Tag" },
  { label: "风险项", value: 3, trend: "down", trendValue: "-1 本周", icon: "AlertTriangle" },
]

export const mockRiskAlerts: RiskAlert[] = [
  { id: "ra-001", projectId: "proj-003", projectName: "ResumeFit", message: "项目暂停超过 2 周，建议确认是否继续", level: "high" },
  { id: "ra-002", projectId: "proj-002", projectName: "ProjectPilot", message: "尚无 Git 集成，版本追踪仍为手动", level: "medium" },
  { id: "ra-003", projectId: "proj-001", projectName: "UI Sense AI", message: "v2.0.7 分支有 3 个未合并 PR", level: "low" },
]

export const mockSuggestions: NextStepSuggestion[] = [
  { id: "ns-001", projectId: "proj-001", projectName: "UI Sense AI", action: "完成 v2.0.8 UI 文案打磨并合并到 main", priority: "high" },
  { id: "ns-002", projectId: "proj-002", projectName: "ProjectPilot", action: "完成 v0.1 静态 UI 后搭建数据库 schema", priority: "high" },
  { id: "ns-003", projectId: "proj-001", projectName: "UI Sense AI", action: "为 v2.1 准备 Demo 数据与演示截图", priority: "medium" },
  { id: "ns-004", projectId: "proj-003", projectName: "ResumeFit", action: "评估最新 AI API 定价，决定是否重启开发", priority: "low" },
]

// ─── Prompt Records ───

export const mockPrompts: PromptRecord[] = [
  {
    id: "pr-001",
    title: "创建 Next.js App Router 项目布局",
    category: "feature",
    rating: 5,
    relatedProjectId: "proj-001",
    relatedProjectName: "UI Sense AI",
    reuseSuggestion: "适用于所有 Next.js 15 新项目初始化，包含 Tailwind v4 + shadcn/ui",
    isFavorite: true,
    createdAt: "2026-06-15T08:00:00Z",
    usageCount: 12,
  },
  {
    id: "pr-002",
    title: "修复 Prisma SQLite 日期字段序列化问题",
    category: "bugfix",
    rating: 4,
    relatedProjectId: "proj-001",
    relatedProjectName: "UI Sense AI",
    reuseSuggestion: "任何 Prisma + SQLite 项目中处理 Date 字段时都可复用",
    isFavorite: false,
    createdAt: "2026-06-10T16:00:00Z",
    usageCount: 5,
  },
  {
    id: "pr-003",
    title: "优化 shadcn/ui Button 圆角与 hover 状态",
    category: "ui-polish",
    rating: 5,
    relatedProjectId: "proj-001",
    relatedProjectName: "UI Sense AI",
    reuseSuggestion: "所有使用 shadcn/ui 的项目统一 UI 风格时的参考模板",
    isFavorite: true,
    createdAt: "2026-06-12T11:00:00Z",
    usageCount: 8,
  },
  {
    id: "pr-004",
    title: "生成 CHANGELOG.md 并同步版本号",
    category: "docs",
    rating: 3,
    relatedProjectId: "proj-001",
    relatedProjectName: "UI Sense AI",
    reuseSuggestion: "发布前文档同步流程，需根据项目结构调整路径",
    isFavorite: false,
    createdAt: "2026-06-08T10:00:00Z",
    usageCount: 3,
  },
  {
    id: "pr-005",
    title: "Git 分支规范与 PR 模板设置",
    category: "git",
    rating: 4,
    relatedProjectId: "proj-002",
    relatedProjectName: "ProjectPilot",
    reuseSuggestion: "新项目初始化 Git 工作流时的标准配置",
    isFavorite: true,
    createdAt: "2026-06-14T09:00:00Z",
    usageCount: 6,
  },
  {
    id: "pr-006",
    title: "UI 视觉回归检查清单",
    category: "review",
    rating: 5,
    relatedProjectId: "proj-001",
    relatedProjectName: "UI Sense AI",
    reuseSuggestion: "每次 UI PR 合并前的标准验收流程",
    isFavorite: false,
    createdAt: "2026-06-05T14:00:00Z",
    usageCount: 15,
  },
  {
    id: "pr-007",
    title: "Tailwind v4 升级迁移脚本",
    category: "feature",
    rating: 4,
    relatedProjectId: "proj-002",
    relatedProjectName: "ProjectPilot",
    reuseSuggestion: "从 Tailwind v3 迁移到 v4 时的自动化步骤",
    isFavorite: false,
    createdAt: "2026-06-13T13:00:00Z",
    usageCount: 4,
  },
  {
    id: "pr-008",
    title: "移动端响应式断点统一调整",
    category: "ui-polish",
    rating: 3,
    relatedProjectId: "proj-003",
    relatedProjectName: "ResumeFit",
    reuseSuggestion: "多项目间统一响应式策略时可以复用断点配置",
    isFavorite: false,
    createdAt: "2026-05-20T10:00:00Z",
    usageCount: 2,
  },
]

// ─── Checklist Items ───

export const mockChecklistItems: ChecklistItem[] = [
  // Functional
  {
    id: "cl-001",
    group: "functional",
    title: "所有页面路由可正常访问",
    description: "验证 5 个主页面及子路由均返回 200，无 404 或构建错误",
    status: "passed",
    risk: "low",
    phase: "v0.1-static-ui",
    note: "已通过 Next.js build 验证",
  },
  {
    id: "cl-002",
    group: "functional",
    title: "Mock 数据在所有页面正确渲染",
    description: "Dashboard / Projects / Prompts / Checklists 页面数据完整展示",
    status: "in-progress",
    risk: "medium",
    phase: "v0.1-static-ui",
  },
  {
    id: "cl-003",
    group: "functional",
    title: "页面间导航无死链",
    description: "Sidebar 菜单、面包屑、卡片点击均正确跳转",
    status: "pending",
    risk: "low",
    phase: "v0.1-static-ui",
  },
  {
    id: "cl-004",
    group: "functional",
    title: "搜索与筛选功能可交互",
    description: "Projects 搜索框与状态筛选 chips 可正常切换",
    status: "pending",
    risk: "medium",
    phase: "v0.1-static-ui",
  },
  // UI
  {
    id: "cl-005",
    group: "ui",
    title: "视觉风格符合 Linear / Raycast 参考",
    description: "低饱和、克制、卡片化，无不必要的大阴影或渐变",
    status: "in-progress",
    risk: "medium",
    phase: "v0.1-static-ui",
  },
  {
    id: "cl-006",
    group: "ui",
    title: "所有交互元素有 hover / selected / disabled 状态",
    description: "按钮、chips、卡片、链接等都有明确三态",
    status: "pending",
    risk: "low",
    phase: "v0.1-static-ui",
  },
  {
    id: "cl-007",
    group: "ui",
    title: "信息层级清晰，呼吸感适中",
    description: "标题/副标题/正文/辅助文字灰度层级分明",
    status: "in-progress",
    risk: "low",
    phase: "v0.1-static-ui",
  },
  {
    id: "cl-008",
    group: "ui",
    title: "圆角规范统一",
    description: "卡片 14-16px，按钮 10px，chips 8px，输入框 10px",
    status: "pending",
    risk: "low",
    phase: "v0.1-static-ui",
  },
  // Git
  {
    id: "cl-009",
    group: "git",
    title: "分支命名符合规范",
    description: "v0.1-static-ui 格式，语义清晰",
    status: "passed",
    risk: "low",
    phase: "v0.1-static-ui",
    note: "当前分支符合规范",
  },
  {
    id: "cl-010",
    group: "git",
    title: "无敏感文件提交",
    description: "检查 .gitignore 覆盖 .env.local、node_modules、uploads",
    status: "passed",
    risk: "low",
    phase: "v0.1-static-ui",
    note: ".gitignore 已由脚手架生成",
  },
  // Security
  {
    id: "cl-011",
    group: "security",
    title: "无硬编码 API Key",
    description: "全量代码搜索确认无真实 API Key 泄露",
    status: "passed",
    risk: "high",
    phase: "v0.1-static-ui",
    note: "v0.1 不接入任何 API，无风险",
  },
  {
    id: "cl-012",
    group: "security",
    title: "依赖无已知高危漏洞",
    description: "npm audit 检查无 critical / high 漏洞",
    status: "pending",
    risk: "medium",
    phase: "v0.1-static-ui",
  },
  // Release
  {
    id: "cl-013",
    group: "release",
    title: "npm run build 通过",
    description: "Next.js 生产构建无错误",
    status: "pending",
    risk: "high",
    phase: "v0.1-static-ui",
  },
  {
    id: "cl-014",
    group: "release",
    title: "npx tsc --noEmit 通过",
    description: "TypeScript 类型检查零错误",
    status: "pending",
    risk: "high",
    phase: "v0.1-static-ui",
  },
  {
    id: "cl-015",
    group: "release",
    title: "npm run lint 通过",
    description: "ESLint 检查零错误零警告",
    status: "pending",
    risk: "medium",
    phase: "v0.1-static-ui",
  },
]

export function getChecklistGroups(): ChecklistGroup[] {
  const groupTypes: ChecklistGroupType[] = ["functional", "ui", "git", "security", "release"]
  const groupLabels: Record<ChecklistGroupType, string> = {
    functional: "功能验收",
    ui: "UI 验收",
    git: "Git 检查",
    security: "安全检查",
    release: "发布检查",
  }
  return groupTypes.map((type) => ({
    type,
    label: groupLabels[type],
    items: mockChecklistItems.filter((item) => item.group === type),
  }))
}

export function getProjectById(id: string): Project | undefined {
  return mockProjects.find((p) => p.id === id)
}

export function getPromptsByProjectId(projectId: string): PromptRecord[] {
  return mockPrompts.filter((p) => p.relatedProjectId === projectId)
}
