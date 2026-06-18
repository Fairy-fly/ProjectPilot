"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface MotionCardProps {
  children: ReactNode
  className?: string
  hover?: "lift" | "scale" | "none"
  asLink?: boolean
}

export function MotionCard({ children, className, hover = "lift", asLink = false }: MotionCardProps) {
  return (
    <motion.div
      className={cn("cursor-pointer", asLink && "block", className)}
      whileHover={
        hover === "lift"
          ? { y: -2, transition: { duration: 0.18, ease: "easeOut" } }
          : hover === "scale"
            ? { scale: 1.01, transition: { duration: 0.18, ease: "easeOut" } }
            : undefined
      }
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}
