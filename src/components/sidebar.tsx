"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FolderKanban,
  MessageSquareText,
  CheckSquare,
  Settings,
  Gauge,
} from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/prompts", label: "Prompts", icon: MessageSquareText },
  { href: "/checklists", label: "Checklists", icon: CheckSquare },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-[224px] flex-col border-r border-sidebar-border bg-sidebar">
      {/* Logo — compact, dev-tool */}
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-sidebar-border px-4">
        <div className="flex size-7 items-center justify-center rounded-md bg-primary">
          <Gauge className="size-3.5 text-primary-foreground" />
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-[13px] font-semibold tracking-tight text-sidebar-foreground">
            ProjectPilot
          </span>
          <span className="text-[10px] font-medium text-sidebar-foreground/35 font-mono tracking-wide">
            DEV COCKPIT
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3">
        <ul className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href))
            const Icon = item.icon

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition-all duration-100",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/55 hover:bg-sidebar-accent/40 hover:text-sidebar-foreground"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-[16px] shrink-0 transition-colors",
                      isActive
                        ? "text-sidebar-accent-foreground"
                        : "text-sidebar-foreground/35 group-hover:text-sidebar-foreground/65"
                    )}
                  />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer: cycle + branch status */}
      <div className="shrink-0 border-t border-sidebar-border px-4 py-3 space-y-2">
        <div className="flex items-center gap-2 text-[11px]">
          <span className="text-sidebar-foreground/35 font-mono">cycle</span>
          <span className="text-sidebar-foreground/70 font-mono font-medium">v0.1.1</span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <span className="inline-flex size-1.5 rounded-full bg-emerald-500" />
          <span className="text-sidebar-foreground/35 font-mono">branch</span>
          <span className="text-sidebar-foreground/55 font-mono truncate">v0.1-static-ui</span>
        </div>
      </div>
    </aside>
  )
}
