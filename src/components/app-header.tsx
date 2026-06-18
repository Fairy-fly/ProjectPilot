"use client"

import { CheckCircle2, GitBranch, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"

interface CommandBarProps {
  className?: string
}

const validationChecks = [
  { label: "build", pass: true },
  { label: "tsc", pass: true },
  { label: "lint", pass: true },
]

export function CommandBar({ className }: CommandBarProps) {
  const allPass = validationChecks.every((c) => c.pass)

  return (
    <header
      className={cn(
        "flex h-12 shrink-0 items-center justify-between border-b border-border bg-background/85 backdrop-blur-sm px-5",
        className
      )}
    >
      {/* Left: cycle + branch */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold text-muted-foreground/50 font-mono uppercase tracking-widest">
            Cycle
          </span>
          <span className="text-[12px] font-semibold text-foreground font-mono">
            v0.1.2
          </span>
        </div>
        <div className="w-px h-4 bg-border/60" />
        <div className="flex items-center gap-2">
          <GitBranch className="size-3 text-muted-foreground/40" />
          <span className="text-[12px] text-muted-foreground font-mono">
            v0.1-static-ui
          </span>
        </div>
        <div className="w-px h-4 bg-border/60" />
        <span className="text-[11px] text-muted-foreground/40 font-mono">
          agent: claude-code
        </span>
      </div>

      {/* Right: validation + release gate */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          {validationChecks.map((check) => (
            <div key={check.label} className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3 text-emerald-500" />
              <span className="text-[10px] font-semibold text-muted-foreground/50 font-mono uppercase">
                {check.label}
              </span>
            </div>
          ))}
        </div>
        <div className="w-px h-4 bg-border/60" />
        <div className="flex items-center gap-1.5">
          <ShieldCheck className={cn("size-3", allPass ? "text-emerald-500" : "text-amber-500")} />
          <span className={cn(
            "text-[10px] font-semibold font-mono uppercase",
            allPass ? "text-emerald-600" : "text-amber-500"
          )}>
            {allPass ? "Gate: Ready" : "Gate: Blocked"}
          </span>
        </div>
      </div>
    </header>
  )
}
