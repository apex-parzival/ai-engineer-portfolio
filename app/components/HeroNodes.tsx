"use client"

import { useEffect, useRef } from "react"

export default function HeroNodes() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = container.getBoundingClientRect()
      const x = (e.clientX - left - width / 2) / 20
      const y = (e.clientY - top - height / 2) / 20

      container.style.transform = `translate(${x}px, ${y}px)`
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative w-[360px] h-[360px] transition-transform duration-300"
    >
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className={`
            absolute rounded-xl
            bg-white/10 backdrop-blur
            border border-white/20
            shadow-lg
            animate-float
          `}
          style={{
            width: 80,
            height: 80,
            top: `${(i % 3) * 110}px`,
            left: `${Math.floor(i / 3) * 110}px`,
            animationDelay: `${i * 0.8}s`
          }}
        />
      ))}
    </div>
  )
}
