"use client"

import React from 'react'

type Props = {
  variant?: 'subtle' | 'wave'
  className?: string
}

export default function SectionDivider({ variant = 'subtle', className = '' }: Props) {
  if (variant === 'wave') {
    return (
      <div aria-hidden className={`relative h-16 sm:h-20 ${className}`}>
        <svg
          className="absolute inset-0 w-full h-full text-slate-100 dark:text-slate-900"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="currentColor"
            d="M0,64L60,69.3C120,75,240,85,360,80C480,75,600,53,720,53.3C840,53,960,75,1080,85.3C1200,96,1320,96,1380,96L1440,96L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z"
            opacity="0.7"
          />
        </svg>
      </div>
    )
  }

  // subtle: gradient hairline divider
  return (
    <div aria-hidden className={`relative ${className}`}>
      <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-slate-800" />
    </div>
  )
}
