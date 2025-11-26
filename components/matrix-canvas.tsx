"use client"

import { useRef, useEffect, useCallback } from "react"
import { useAnimationGrid } from "@/hooks/use-animation-grid"

const CELL_SIZE = 20
const RADIUS = 150

export function MatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameId = useRef<number>()
  const { grid, resetIdleState } = useAnimationGrid()

  const animate = useCallback(
    (now: number) => {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext("2d", { alpha: false })
      if (!ctx) return

      grid.checkIdleState(now)
      grid.updateCells(now)

      // Clear canvas with background color
      ctx.fillStyle = "rgb(6, 6, 15)" // --color-background
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw matrix characters
      ctx.fillStyle = "rgb(139, 92, 246)" // --color-primary
      ctx.font = 'bold 16px "JetBrains Mono", "Fira Code", "Consolas", "Lucida Console", monospace'
      ctx.textBaseline = 'top'

      const globalOpacity = grid.getGlobalOpacity(now)

      grid.activeCells.forEach((cell) => {
        const elapsed = now - cell.startTime
        let opacity = Math.max(0, 1 - elapsed / 500)
        opacity *= globalOpacity

        ctx.globalAlpha = opacity * 0.5
        ctx.fillText(cell.char, cell.x * CELL_SIZE, cell.y * CELL_SIZE + CELL_SIZE)
      })

      ctx.globalAlpha = 1
      animationFrameId.current = requestAnimationFrame(animate)
    },
    [grid],
  )

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      resetIdleState()

      const gridX = Math.floor(e.clientX / CELL_SIZE)
      const gridY = Math.floor(e.clientY / CELL_SIZE)
      const radiusInCells = Math.ceil(RADIUS / CELL_SIZE)

      for (let j = -radiusInCells; j <= radiusInCells; j++) {
        for (let i = -radiusInCells; i <= radiusInCells; i++) {
          const distance = Math.sqrt(i * i + j * j) * CELL_SIZE
          if (distance >= RADIUS) continue

          const currentX = gridX + i
          const currentY = gridY + j
          const key = `${currentX},${currentY}`

          if (!grid.activeCells.has(key)) {
            const pregenCell = grid.pregeneratedGrid.get(key)
            if (pregenCell) {
              grid.addActiveCell(key, {
                x: currentX,
                y: currentY,
                char: pregenCell.char,
                startTime: performance.now(),
              })
            }
          }
        }
      }
    },
    [grid, resetIdleState],
  )

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      e.preventDefault()
      const touch = e.touches[0]
      if (touch) {
        handleMouseMove({
          clientX: touch.clientX,
          clientY: touch.clientY,
        } as MouseEvent)
      }
    },
    [handleMouseMove],
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      grid.handleResize()
    }

    resizeCanvas()

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("touchmove", handleTouchMove, { passive: false })
    window.addEventListener("resize", resizeCanvas)

    animationFrameId.current = requestAnimationFrame(animate)

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("resize", resizeCanvas)
      grid.cleanup()
    }
  }, [animate, handleMouseMove, handleTouchMove, grid])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none select-none" aria-hidden="true" />
}
