import { useRef, useLayoutEffect } from "react"

export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMouseMove = (e: MouseEvent) => {
      const { width, height, left, top } = el.getBoundingClientRect()
      const x = e.clientX - left
      const y = e.clientY - top

      const rotateX = ((y / height) - 0.5) * -30 // max 15deg
      const rotateY = ((x / width) - 0.5) * 30   // max 15deg

      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`
    }

    const handleMouseEnter = () => {
      el.style.transition = "transform 0.1s ease-out"
      el.style.willChange = "transform"
    }
    
    const handleMouseLeave = () => {
      el.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)"
      el.style.transition = "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)"
    }

    el.addEventListener("mouseenter", handleMouseEnter);
    el.addEventListener("mousemove", handleMouseMove)
    el.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mousemove", handleMouseMove)
      el.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return ref
} 