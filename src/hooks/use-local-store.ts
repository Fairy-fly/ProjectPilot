"use client"

import { useState, useEffect, useCallback } from "react"
import type { Project, PromptRecord, ChecklistItem } from "@/lib/types"
import type { LocalSettings } from "@/lib/default-data"
import { defaultProjects, defaultPrompts, defaultChecklistItems, defaultSettings } from "@/lib/default-data"
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getPrompts,
  createPrompt,
  updatePrompt,
  deletePrompt,
  togglePromptFavorite,
  getChecklistItems,
  updateChecklistItemStatus,
  getSettings,
  saveSettings,
  exportAllData,
  resetAllData,
  restoreDefaultData,
  getRiskAlerts,
  getSuggestions,
} from "@/lib/storage"

// ─── Projects ───

export function useLocalProjects() {
  const [projects, setProjects] = useState<Project[]>(defaultProjects)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProjects(getProjects())
    setMounted(true)
  }, [])

  const add = useCallback((input: Omit<Project, "id" | "updatedAt">) => {
    const project = createProject(input)
    setProjects((prev) => [...prev, project])
    return project
  }, [])

  const update = useCallback((id: string, input: Partial<Project>) => {
    const updated = updateProject(id, input)
    if (updated) setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)))
    return updated
  }, [])

  const remove = useCallback((id: string) => {
    const ok = deleteProject(id)
    if (ok) setProjects((prev) => prev.filter((p) => p.id !== id))
    return ok
  }, [])

  return { projects, mounted, add, update, remove }
}

// ─── Prompts ───

export function useLocalPrompts() {
  const [prompts, setPrompts] = useState<PromptRecord[]>(defaultPrompts)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrompts(getPrompts())
    setMounted(true)
  }, [])

  const add = useCallback((input: Omit<PromptRecord, "id" | "createdAt">) => {
    const prompt = createPrompt(input)
    setPrompts((prev) => [...prev, prompt])
    return prompt
  }, [])

  const update = useCallback((id: string, input: Partial<PromptRecord>) => {
    const updated = updatePrompt(id, input)
    if (updated) setPrompts((prev) => prev.map((p) => (p.id === id ? updated : p)))
    return updated
  }, [])

  const remove = useCallback((id: string) => {
    const ok = deletePrompt(id)
    if (ok) setPrompts((prev) => prev.filter((p) => p.id !== id))
    return ok
  }, [])

  const toggleFav = useCallback((id: string) => {
    const updated = togglePromptFavorite(id)
    if (updated) setPrompts((prev) => prev.map((p) => (p.id === id ? updated : p)))
    return updated
  }, [])

  return { prompts, mounted, add, update, remove, toggleFav }
}

// ─── Checklists ───

export function useLocalChecklists() {
  const [items, setItems] = useState<ChecklistItem[]>(defaultChecklistItems)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(getChecklistItems())
    setMounted(true)
  }, [])

  const toggleStatus = useCallback((id: string) => {
    setItems((prev) => {
      const current = prev.find((i) => i.id === id)
      if (!current) return prev
      const next: ChecklistItem["status"] =
        current.status === "pending" ? "in-progress" :
        current.status === "in-progress" ? "passed" :
        current.status === "passed" ? "failed" : "pending"
      updateChecklistItemStatus(id, next)
      return prev.map((i) => (i.id === id ? { ...i, status: next } : i))
    })
  }, [])

  return { items, mounted, toggleStatus }
}

// ─── Settings ───

export function useLocalSettings() {
  const [settings, setSettings] = useState<LocalSettings>(defaultSettings)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSettings(getSettings())
    setMounted(true)
  }, [])

  const update = useCallback((input: Partial<LocalSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...input }
      saveSettings(next)
      return next
    })
  }, [])

  const exportData = useCallback(() => exportAllData(), [])
  const resetData = useCallback(() => { resetAllData(); setSettings(defaultSettings) }, [])
  const restoreDefaults = useCallback(() => { restoreDefaultData(); setSettings(getSettings()) }, [])

  return { settings, mounted, update, exportData, resetData, restoreDefaults }
}

export { getRiskAlerts, getSuggestions }
