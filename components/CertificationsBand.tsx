"use client"

import React from 'react'

const logos = [
  { label: 'ISO 9001', svg: (
    <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M9 24h30" stroke="currentColor" strokeWidth="2" />
      <path d="M24 9v30" stroke="currentColor" strokeWidth="2" />
    </svg>
  )},
  { label: 'OSHA', svg: (
    <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden>
      <rect x="6" y="10" width="36" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 18h24M12 24h18M12 30h12" stroke="currentColor" strokeWidth="2" />
    </svg>
  )},
  { label: 'NFPA', svg: (
    <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden>
      <rect x="8" y="8" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M24 14l6 6-6 6-6-6 6-6z" fill="currentColor" />
    </svg>
  )},
  { label: 'UL', svg: (
    <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden>
      <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M18 18v12a6 6 0 0012 0V18" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )},
  { label: 'CE', svg: (
    <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden>
      <path d="M30 16a12 12 0 100 16" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M36 16a12 12 0 100 16" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )},
]

export default function CertificationsBand() {
  return (
    <div className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur p-4">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-slate-500 dark:text-slate-400">
            {logos.map((l, i) => (
              <div key={i} className="inline-flex items-center gap-2" title={l.label} aria-label={l.label}>
                <div className="text-slate-400 dark:text-slate-500">{l.svg}</div>
                <span className="text-sm font-medium">{l.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
