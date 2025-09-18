import React from 'react'

interface BackgroundGridProps {
  size?: number
  color?: string
  opacity?: number
  className?: string
}

export function BackgroundGrid({ size = 32, color = '#0f172a', opacity = 0.02, className = '' }: BackgroundGridProps) {
  return (
    <div
      aria-hidden
      className={`absolute inset-0 -z-10 ${className}`}
      style={{
        opacity,
        backgroundImage: `radial-gradient(circle at 1px 1px, ${color} 1px, transparent 0)`,
        backgroundSize: `${size}px ${size}px`
      }}
    />
  )
}

interface NoiseOverlayProps {
  opacity?: number
  className?: string
}

export function NoiseOverlay({ opacity = 0.03, className = '' }: NoiseOverlayProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 mix-blend-multiply ${className}`} style={{ opacity }} aria-hidden>
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" opacity="0.35"></rect>
      </svg>
    </div>
  )
}
