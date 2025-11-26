"use client"

import { createContext, useContext, type ReactNode } from "react"
import { useAnimationGrid } from "@/hooks/use-animation-grid"

const AnimationContext = createContext<ReturnType<typeof useAnimationGrid> | null>(null)

export function AnimationProvider({ children }: { children: ReactNode }) {
  const animationGrid = useAnimationGrid()

  return <AnimationContext.Provider value={animationGrid}>{children}</AnimationContext.Provider>
}

export function useAnimationContext() {
  const context = useContext(AnimationContext)
  if (!context) {
    throw new Error("useAnimationContext must be used within AnimationProvider")
  }
  return context
}
