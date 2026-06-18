import { cn } from "@/lib/utils"

interface FilterChipProps {
  label: string
  isSelected: boolean
  onClick: () => void
  count?: number
  className?: string
}

export function FilterChip({ label, isSelected, onClick, count, className }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium leading-none transition-all duration-150",
        isSelected
          ? "border-primary/30 bg-accent text-accent-foreground ring-1 ring-primary/10"
          : "border-border bg-card text-muted-foreground hover:border-border/80 hover:text-foreground hover:bg-muted/50",
        className
      )}
    >
      {label}
      {count !== undefined && (
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none",
            isSelected ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
          )}
        >
          {count}
        </span>
      )}
    </button>
  )
}
