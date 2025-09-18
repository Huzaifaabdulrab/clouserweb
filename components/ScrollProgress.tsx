"use client"

import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    const setRM = () => setReducedMotion(!!mql.matches)
    setRM()
    mql.addEventListener?.('change', setRM)

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const pct = height > 0 ? Math.min(100, Math.max(0, (scrollTop / height) * 100)) : 0
      setProgress(pct)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      mql.removeEventListener?.('change', setRM)
    }
  }, [])

  return (
    <div aria-hidden className="fixed top-0 left-0 right-0 z-50">
      <div className="h-0.5 w-full bg-transparent">
        <div
          className={`h-full bg-gradient-to-r from-ink-600 via-ink-400 to-ink-600 ${reducedMotion ? '' : 'transition-[width] duration-150'}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
