"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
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
  { href: "/checklists", label: "Checks", icon: CheckSquare },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function CommandRail() {
  const pathname = usePathname()

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-[68px] flex-col items-center border-r border-sidebar-border bg-sidebar py-3">
      {/* Compact logo */}
      <Link href="/dashboard" aria-label="ProjectPilot Home" className="flex shrink-0 size-9 items-center justify-center rounded-lg bg-primary mb-4 hover:bg-primary/90 transition-colors">
        <Gauge className="size-4 text-primary-foreground" />
      </Link>

      {/* Nav icons */}
      <nav className="flex-1 flex flex-col items-center gap-1 w-full px-2">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href))
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className="relative flex size-10 items-center justify-center rounded-lg group/tooltip"
            >
              {/* Sliding highlight */}
              {isActive && (
                <motion.div
                  layoutId="command-rail-active"
                  className="absolute inset-1 rounded-lg bg-sidebar-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                className={cn(
                  "relative z-10 size-[18px] shrink-0 transition-colors",
                  isActive
                    ? "text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/40 group-hover/tooltip:text-sidebar-foreground/70"
                )}
              />

              {/* Tooltip on hover */}
              <span
                className={cn(
                  "absolute left-full ml-2.5 px-2 py-1 rounded-md bg-foreground text-[11px] font-medium text-background whitespace-nowrap z-50",
                  "opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-150",
                  "pointer-events-none"
                )}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </nav>

      {/* Bottom status dots */}
      <div className="shrink-0 flex flex-col items-center gap-3">
        <div className="flex flex-col items-center gap-1.5">
          <span className="inline-flex size-1.5 rounded-full bg-emerald-500" title="cycle active" />
          <span className="text-[9px] text-sidebar-foreground/35 font-mono leading-none">v0.1.2</span>
        </div>
      </div>
    </aside>
  )
}
