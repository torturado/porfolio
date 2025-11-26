"use client"

import { useMemo } from "react"

const KATAKANA =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポ"
const getRandomChar = () => KATAKANA[Math.floor(Math.random() * KATAKANA.length)]

const CELL_SIZE = 20
const FADE_DURATION = 500
const IDLE_TIMEOUT = 2000

class AnimationGrid {
  activeCells = new Map()
  pregeneratedGrid = new Map()
  isIdle = false
  lastMouseMove = performance.now()
  globalFadeStart: number | null = null

  constructor() {
    this.generateGrid()
  }

  generateGrid() {
    if (typeof window === "undefined") return

    const cols = Math.ceil(window.innerWidth / CELL_SIZE)
    const rows = Math.ceil(window.innerHeight / CELL_SIZE)

    this.pregeneratedGrid.clear()

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        this.pregeneratedGrid.set(`${x},${y}`, { char: getRandomChar() })
      }
    }
  }

  getGlobalOpacity = (now: number) => {
    if (this.isIdle && this.globalFadeStart !== null) {
      const elapsed = now - this.globalFadeStart
      return Math.max(0, 1 - elapsed / FADE_DURATION)
    }
    return 1
  }

  updateCells = (now: number) => {
    if (this.isIdle && this.globalFadeStart !== null) {
      if (now - this.globalFadeStart >= FADE_DURATION) {
        this.activeCells.clear()
      }
    } else {
      const toDelete: string[] = []
      this.activeCells.forEach((cell: any, key: string) => {
        if (now - cell.startTime > FADE_DURATION) {
          toDelete.push(key)
        }
      })
      toDelete.forEach((key) => this.activeCells.delete(key))
    }
  }

  checkIdleState = (now: number) => {
    if (!this.isIdle && now - this.lastMouseMove > IDLE_TIMEOUT) {
      this.isIdle = true
      this.globalFadeStart = now
    }
  }

  resetIdleState = () => {
    this.isIdle = false
    this.globalFadeStart = null
    this.lastMouseMove = performance.now()
  }

  addActiveCell = (key: string, cell: any) => {
    this.activeCells.set(key, cell)
  }

  handleResize = () => {
    this.generateGrid()
  }

  cleanup = () => {
    this.activeCells.clear()
    this.pregeneratedGrid.clear()
  }
}

export function useAnimationGrid() {
  const grid = useMemo(() => new AnimationGrid(), [])

  const resetIdleState = () => {
    grid.resetIdleState()
  }

  return { grid, resetIdleState }
}
