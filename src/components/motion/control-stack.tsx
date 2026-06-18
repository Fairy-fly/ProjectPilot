"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { StaggerContainer, StaggerItem } from "./stagger-container"

interface ControlStackProps {
  children: ReactNode
  className?: string
}

export function ControlStack({ children, className }: ControlStackProps) {
  return (
    <motion.aside
      className={cn("flex w-full shrink-0 flex-col gap-4 lg:w-[272px]", className)}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, ease: "easeOut", delay: 0.1 }}
    >
      <StaggerContainer>{children}</StaggerContainer>
    </motion.aside>
  )
}

export function ControlStackPanel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <StaggerItem>
      <div className={cn("rounded-xl border border-border bg-card p-4", className)}>
        {children}
      </div>
    </StaggerItem>
  )
}
