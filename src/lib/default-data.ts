import type { Project, PromptRecord, ChecklistItem, RiskAlert, NextStepSuggestion } from "./types"

// ─── Default Projects ───

export const defaultProjects: Project[] = [
  {
    id: "proj-001",
    name: "UI Sense AI",
    description: "个人 UI 灵感采集、审美偏好学习、Agent 提示词生成平台",
    status: "active",
    currentPhase: "v2.1.0 — Scope Guard & Page/Module Split",
    currentVersion: "v2.1.0",
    currentTag: "v2.1.0",
    branch: "main",
    progress: 90,
    riskLevel: "low",
    nextAction: "完成 v2.1 阶段验收，合并到 main",
    updatedAt: "2026-06-18T10:30:00Z",
    phases: [
      { id: "ph-001", name: "MVP 核心功能", version: "v1.0", status: "completed", completedAt: "2026-03-15" },
      { id: "ph-002", name: "AI 分析与审美记忆", version: "v1.4–v1.9", status: "completed", completedAt: "2026-05-20" },
      { id: "ph-003", name: "本地产品打磨", version: "v2.0", status: "completed", completedAt: "2026-06-10" },
      { id: "ph-004", name: "Scope Guard & Page/Module Split", version: "v2.1", status: "active" },
    ],
  },
  {
    id: "proj-002",
    name: "ProjectPilot",
    description: "AI 项目开发驾驶舱 — 管理 Claude Code / Codex 协同开发项目",
    status: "active",
    currentPhase: "v0.2 — 本地持久化",
    currentVersion: "v0.2.0",
    currentTag: "—",
    branch: "v0.2-local-usable",
    progress: 30,
    riskLevel: "medium",
    nextAction: "实现 localStorage 数据层，完成项目 CRUD",
    updatedAt: "2026-06-18T14:00:00Z",
    phases: [
      { id: "ph-101", name: "静态 UI 与布局轮廓", version: "v0.1", status: "completed", completedAt: "2026-06-18" },
      { id: "ph-102", name: "本地持久化", version: "v0.2", status: "active" },
      { id: "ph-103", name: "Git 集成", version: "v0.3", status: "planned" },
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
    updatedAt: "2026-06-01T14:00:00Z",
    phases: [
      { id: "ph-201", name: "原型与概念验证", version: "v0.1", status: "completed", completedAt: "2026-04-10" },
      { id: "ph-202", name: "核心匹配引擎", version: "v0.2", status: "completed", completedAt: "2026-05-15" },
      { id: "ph-203", name: "UX 打磨与发布", version: "v0.3", status: "planned" },
    ],
  },
]

// ─── Default Prompts ───

export const defaultPrompts: PromptRecord[] = [
  {
    id: "pr-001",
    title: "创建 Next.js App Router 项目布局",
    category: "feature",
    rating: 5,
    relatedProjectId: "proj-001",
    relatedProjectName: "UI Sense AI",
    reuseSuggestion: "适用于所有 Next.js 15 新项目初始化",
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
    reuseSuggestion: "Prisma + SQLite 项目中处理 Date 字段时复用",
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
    reuseSuggestion: "所有使用 shadcn/ui 项目统一 UI 风格的参考模板",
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
    reuseSuggestion: "发布前文档同步流程",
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

// ─── Default Checklist Items ───

export const defaultChecklistItems: ChecklistItem[] = [
  { id: "cl-001", group: "functional", title: "所有页面路由可正常访问", description: "验证主页面及子路由均返回 200", status: "passed", risk: "low", phase: "v0.2-local-usable", note: "已通过 Next.js build 验证" },
  { id: "cl-002", group: "functional", title: "数据在刷新后持久保留", description: "新增/编辑/删除操作后刷新页面，数据仍保留", status: "in-progress", risk: "medium", phase: "v0.2-local-usable" },
  { id: "cl-003", group: "functional", title: "页面间导航无死链", description: "Sidebar 菜单、卡片点击均正确跳转", status: "pending", risk: "low", phase: "v0.2-local-usable" },
  { id: "cl-004", group: "functional", title: "搜索与筛选功能可交互", description: "Projects/Prompts 搜索框与筛选 chips 可正常使用", status: "pending", risk: "medium", phase: "v0.2-local-usable" },
  { id: "cl-005", group: "ui", title: "视觉风格符合 Dev Cockpit 参考", description: "低饱和、克制、卡片化、Command Rail 布局", status: "in-progress", risk: "medium", phase: "v0.2-local-usable" },
  { id: "cl-006", group: "ui", title: "交互元素有 hover / selected / disabled 三态", description: "按钮、chips、卡片、链接等都有明确三态", status: "pending", risk: "low", phase: "v0.2-local-usable" },
  { id: "cl-007", group: "ui", title: "信息层级清晰", description: "标题/副标题/正文/辅助文字灰度层级分明", status: "in-progress", risk: "low", phase: "v0.2-local-usable" },
  { id: "cl-008", group: "ui", title: "圆角规范统一", description: "卡片 12-16px，按钮 10px，chips 8px", status: "pending", risk: "low", phase: "v0.2-local-usable" },
  { id: "cl-009", group: "git", title: "分支命名符合规范", description: "v0.2-local-usable 格式", status: "passed", risk: "low", phase: "v0.2-local-usable", note: "当前分支符合规范" },
  { id: "cl-010", group: "git", title: "无敏感文件提交", description: "检查 .gitignore 覆盖 .env.local、node_modules", status: "passed", risk: "low", phase: "v0.2-local-usable", note: ".gitignore 已由脚手架生成" },
  { id: "cl-011", group: "security", title: "无硬编码 API Key", description: "全量代码搜索确认无真实 API Key 泄露", status: "passed", risk: "high", phase: "v0.2-local-usable", note: "v0.2 不接入任何 API，无风险" },
  { id: "cl-012", group: "security", title: "依赖无已知高危漏洞", description: "npm audit 检查无 critical / high 漏洞", status: "pending", risk: "medium", phase: "v0.2-local-usable" },
  { id: "cl-013", group: "release", title: "npm run build 通过", description: "Next.js 生产构建无错误", status: "pending", risk: "high", phase: "v0.2-local-usable" },
  { id: "cl-014", group: "release", title: "npx tsc --noEmit 通过", description: "TypeScript 类型检查零错误", status: "pending", risk: "high", phase: "v0.2-local-usable" },
  { id: "cl-015", group: "release", title: "npm run lint 通过", description: "ESLint 检查零错误零警告", status: "pending", risk: "medium", phase: "v0.2-local-usable" },
]

// ─── Default Settings ───

export interface LocalSettings {
  defaultAgent: "claude-code" | "codex" | "cursor"
  defaultTechStack: string[]
  showEnglishLabels: boolean
  animationIntensity: "normal" | "reduced"
}

export const defaultSettings: LocalSettings = {
  defaultAgent: "claude-code",
  defaultTechStack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  showEnglishLabels: false,
  animationIntensity: "normal",
}

// ─── Default Risk Alerts & Suggestions ───

export const defaultRiskAlerts: RiskAlert[] = [
  { id: "ra-001", projectId: "proj-003", projectName: "ResumeFit", message: "项目暂停超过 2 周，建议确认是否继续", level: "high" },
  { id: "ra-002", projectId: "proj-002", projectName: "ProjectPilot", message: "尚无 Git 集成，版本追踪仍为手动", level: "medium" },
  { id: "ra-003", projectId: "proj-001", projectName: "UI Sense AI", message: "v2.1 分支有待验收功能", level: "low" },
]

export const defaultSuggestions: NextStepSuggestion[] = [
  { id: "ns-001", projectId: "proj-001", projectName: "UI Sense AI", action: "完成 v2.1 Scope Guard 验收并合并到 main", priority: "high" },
  { id: "ns-002", projectId: "proj-002", projectName: "ProjectPilot", action: "完成 v0.2 localStorage 数据层", priority: "high" },
  { id: "ns-003", projectId: "proj-001", projectName: "UI Sense AI", action: "为 v2.1 准备 Demo 数据与演示截图", priority: "medium" },
  { id: "ns-004", projectId: "proj-003", projectName: "ResumeFit", action: "评估最新 AI API 定价，决定是否重启开发", priority: "low" },
]
