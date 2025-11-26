"use client"

import { useEffect } from "react"

interface UseKeyboardNavigationProps {
  onNext: () => void
  onPrev: () => void
  onSelect: (index: number) => void
  maxIndex: number
}

export function useKeyboardNavigation({ onNext, onPrev, onSelect, maxIndex }: UseKeyboardNavigationProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowRight":
        case " ":
          event.preventDefault()
          onNext()
          break
        case "ArrowLeft":
          event.preventDefault()
          onPrev()
          break
        case "1":
        case "2":
        case "3":
          event.preventDefault()
          const index = Number.parseInt(event.key) - 1
          if (index >= 0 && index <= maxIndex) {
            onSelect(index)
          }
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onNext, onPrev, onSelect, maxIndex])
}
