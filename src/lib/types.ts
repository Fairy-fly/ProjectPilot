// ─── Core domain types for ProjectPilot ───

export type ProjectStatus = "active" | "paused" | "completed" | "archived"
export type RiskLevel = "low" | "medium" | "high" | "critical"
export type PromptCategory =
  | "feature"
  | "bugfix"
  | "ui-polish"
  | "docs"
  | "git"
  | "review"
export type ChecklistGroupType =
  | "functional"
  | "ui"
  | "git"
  | "security"
  | "release"
export type ChecklistItemStatus = "pending" | "in-progress" | "passed" | "failed" | "skipped"

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  currentPhase: string
  currentVersion: string
  currentTag: string
  branch: string
  progress: number // 0-100
  riskLevel: RiskLevel
  nextAction: string
  repoUrl?: string
  updatedAt: string // ISO date
  phases: ProjectPhase[]
}

export interface ProjectPhase {
  id: string
  name: string
  version: string
  status: "completed" | "active" | "planned"
  completedAt?: string
}

export interface PromptRecord {
  id: string
  title: string
  category: PromptCategory
  rating: number // 1-5
  relatedProjectId: string
  relatedProjectName: string
  reuseSuggestion: string
  isFavorite: boolean
  createdAt: string
  usageCount: number
}

export interface ChecklistItem {
  id: string
  group: ChecklistGroupType
  title: string
  description: string
  status: ChecklistItemStatus
  risk: RiskLevel
  phase: string
  note?: string
}

export interface ChecklistGroup {
  type: ChecklistGroupType
  label: string
  items: ChecklistItem[]
}

export interface StatData {
  label: string
  value: number | string
  trend?: "up" | "down" | "neutral"
  trendValue?: string
  icon: string
}

export interface RiskAlert {
  id: string
  projectId: string
  projectName: string
  message: string
  level: RiskLevel
}

export interface NextStepSuggestion {
  id: string
  projectId: string
  projectName: string
  action: string
  priority: "high" | "medium" | "low"
}
