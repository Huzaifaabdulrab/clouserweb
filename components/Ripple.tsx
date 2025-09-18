"use client"

import React, { useEffect, useRef, useState } from 'react'

type RippleItem = { id: number; x: number; y: number }

type Props = {
  colorClass?: string // e.g., 'bg-slate-400/20'
  durationMs?: number
}

export default function Ripple({ colorClass = 'bg-slate-400/25 dark:bg-slate-300/20', durationMs = 600 }: Props) {
  const containerRef = useRef<HTMLSpanElement | null>(null)
  const [ripples, setRipples] = useState<RippleItem[]>([])
  const idRef = useRef(0)

  useEffect(() => {
    const node = containerRef.current?.parentElement
    if (!node) return

    node.style.position ||= 'relative'
    node.style.overflow ||= 'hidden'

    const onClick = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const id = ++idRef.current
      setRipples((prev) => [...prev, { id, x, y }])
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id))
      }, durationMs)
    }

    node.addEventListener('click', onClick)
    return () => node.removeEventListener('click', onClick)
  }, [durationMs])

  return (
    <span ref={containerRef} aria-hidden className="pointer-events-none absolute inset-0">
      {ripples.map((r) => (
        <span
          key={r.id}
          className={`absolute ${colorClass} rounded-full scale-0 animate-[ripple_var_--dur_ease-out_forwards]`}
          style={{
            left: r.x,
            top: r.y,
            width: '20rem',
            height: '20rem',
            marginLeft: '-10rem',
            marginTop: '-10rem',
            // @ts-ignore custom property used in keyframes
            ['--dur' as any]: `${durationMs}ms`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes ripple {
          0% { transform: scale(0); opacity: 0.35; }
          60% { transform: scale(1); opacity: 0.2; }
          100% { transform: scale(1.2); opacity: 0; }
        }
      `}</style>
    </span>
  )
}
