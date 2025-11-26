"use client"

import { useState, useEffect, useRef } from "react"

export function useScrambleText(originalText: string, scramble: boolean) {
  const [text, setText] = useState(originalText)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setText(originalText)

    if (scramble) {
      let iteration = 0
      const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()[]"

      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }

      intervalRef.current = setInterval(() => {
        if (iteration >= 5) {
          setText(originalText)
          if (intervalRef.current) clearInterval(intervalRef.current)
          return
        }

        const scrambledText = originalText
          .split("")
          .map((char) => (char === " " ? " " : letters[Math.floor(Math.random() * letters.length)]))
          .join("")

        setText(scrambledText)
        iteration += 1
      }, 65)

      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current)
      }
    }
  }, [originalText, scramble])

  return text
}
