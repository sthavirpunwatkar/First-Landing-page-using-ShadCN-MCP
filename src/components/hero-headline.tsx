"use client"

import * as React from "react"
import gsap from "gsap"
import { cn } from "@/lib/utils"

type HeroHeadlineProps = {
  text: string
  className?: string
}

export function HeroHeadline({ text, className }: HeroHeadlineProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null)

  React.useLayoutEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const chars = gsap.utils.toArray<HTMLElement>(".hero-char")

      // Start slightly below, dip further down, then settle to 0
      gsap.set(chars, { yPercent: 120 })
      gsap.to(chars, {
        keyframes: [
          { yPercent: 140, duration: 0.18, ease: "power2.out" },
          { yPercent: 0, duration: 0.6, ease: "power3.out" },
        ],
        stagger: { each: 0.045, from: "start" },
        delay: 0.1,
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const words = React.useMemo(() => text.split(" "), [text])

  return (
    <div ref={containerRef} className={cn("leading-[1.05]", className)}>
      {words.map((word, wordIndex) => (
        <div
          key={`${word}-${wordIndex}`}
          className={cn(
            "overflow-hidden inline-block align-bottom",
            wordIndex < words.length - 1 && "mr-2"
          )}
        >
          {Array.from(word).map((ch, i) => (
            <span
              key={`${wordIndex}-${i}-${ch}`}
              className="hero-char inline-block will-change-transform"
              aria-hidden
            >
              {ch}
            </span>
          ))}
        </div>
      ))}
      {/* Keep accessible text for screen readers */}
      <span className="sr-only">{text}</span>
    </div>
  )
} 