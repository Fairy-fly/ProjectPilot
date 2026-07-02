"use client"

import type { Project, PromptRecord, ChecklistItem } from "./types"
import type { LocalSettings } from "./default-data"
import {
  defaultProjects,
  defaultPrompts,
  defaultChecklistItems,
  defaultRiskAlerts,
  defaultSuggestions,
  defaultSettings,
} from "./default-data"

// ─── Storage Keys ───

const KEYS = {
  projects: "pp_projects",
  prompts: "pp_prompts",
  checklists: "pp_checklists",
  settings: "pp_settings",
} as const

// ─── Generic Helpers ───

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, data: T): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    // storage full or inaccessible — silently fail
  }
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

// ─── Projects ───

export function getProjects(): Project[] {
  return read<Project[]>(KEYS.projects, defaultProjects)
}

export function saveProjects(projects: Project[]): void {
  write(KEYS.projects, projects)
}

export function createProject(input: Omit<Project, "id" | "updatedAt">): Project {
  const projects = getProjects()
  const project: Project = {
    ...input,
    id: generateId(),
    updatedAt: new Date().toISOString(),
  }
  saveProjects([...projects, project])
  return project
}

export function updateProject(id: string, input: Partial<Project>): Project | null {
  const projects = getProjects()
  const index = projects.findIndex((p) => p.id === id)
  if (index === -1) return null
  projects[index] = { ...projects[index], ...input, updatedAt: new Date().toISOString() }
  saveProjects(projects)
  return projects[index]
}

export function deleteProject(id: string): boolean {
  const projects = getProjects()
  const filtered = projects.filter((p) => p.id !== id)
  if (filtered.length === projects.length) return false
  saveProjects(filtered)
  return true
}

// ─── Prompts ───

export function getPrompts(): PromptRecord[] {
  return read<PromptRecord[]>(KEYS.prompts, defaultPrompts)
}

export function savePrompts(prompts: PromptRecord[]): void {
  write(KEYS.prompts, prompts)
}

export function createPrompt(input: Omit<PromptRecord, "id" | "createdAt">): PromptRecord {
  const prompts = getPrompts()
  const prompt: PromptRecord = {
    ...input,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }
  savePrompts([...prompts, prompt])
  return prompt
}

export function updatePrompt(id: string, input: Partial<PromptRecord>): PromptRecord | null {
  const prompts = getPrompts()
  const index = prompts.findIndex((p) => p.id === id)
  if (index === -1) return null
  prompts[index] = { ...prompts[index], ...input }
  savePrompts(prompts)
  return prompts[index]
}

export function deletePrompt(id: string): boolean {
  const prompts = getPrompts()
  const filtered = prompts.filter((p) => p.id !== id)
  if (filtered.length === prompts.length) return false
  savePrompts(filtered)
  return true
}

export function togglePromptFavorite(id: string): PromptRecord | null {
  const prompts = getPrompts()
  const index = prompts.findIndex((p) => p.id === id)
  if (index === -1) return null
  prompts[index].isFavorite = !prompts[index].isFavorite
  savePrompts(prompts)
  return prompts[index]
}

// ─── Checklists ───

export function getChecklistItems(): ChecklistItem[] {
  return read<ChecklistItem[]>(KEYS.checklists, defaultChecklistItems)
}

export function saveChecklistItems(items: ChecklistItem[]): void {
  write(KEYS.checklists, items)
}

export function updateChecklistItemStatus(
  id: string,
  status: ChecklistItem["status"]
): ChecklistItem | null {
  const items = getChecklistItems()
  const index = items.findIndex((i) => i.id === id)
  if (index === -1) return null
  items[index].status = status
  saveChecklistItems(items)
  return items[index]
}

// ─── Settings ───

export function getSettings(): LocalSettings {
  return read<LocalSettings>(KEYS.settings, defaultSettings)
}

export function saveSettings(settings: LocalSettings): void {
  write(KEYS.settings, settings)
}

// ─── Export / Reset / Restore ───

export function exportAllData(): string {
  const data = {
    exportedAt: new Date().toISOString(),
    projects: getProjects(),
    prompts: getPrompts(),
    checklists: getChecklistItems(),
    settings: getSettings(),
  }
  return JSON.stringify(data, null, 2)
}

export function resetAllData(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(KEYS.projects)
  localStorage.removeItem(KEYS.prompts)
  localStorage.removeItem(KEYS.checklists)
  localStorage.removeItem(KEYS.settings)
}

export function restoreDefaultData(): void {
  saveProjects(defaultProjects)
  savePrompts(defaultPrompts)
  saveChecklistItems(defaultChecklistItems)
  saveSettings(defaultSettings)
}

// ─── Derived helpers ───

export function getRiskAlerts(): typeof defaultRiskAlerts {
  // Recompute from live project data
  const projects = getProjects()
  const alerts: typeof defaultRiskAlerts = []
  if (projects.find((p) => p.id === "proj-003")?.status === "paused")
    alerts.push(defaultRiskAlerts[0])
  if (projects.find((p) => p.id === "proj-002")?.status === "active")
    alerts.push(defaultRiskAlerts[1])
  if (projects.find((p) => p.id === "proj-001"))
    alerts.push(defaultRiskAlerts[2])
  return alerts.length > 0 ? alerts : defaultRiskAlerts
}

export function getSuggestions(): typeof defaultSuggestions {
  return defaultSuggestions
}
