"use client";

import React from 'react'
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import LogoLoader from './LogoLoader';

export default function NavBar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light'
  })
  const [active, setActive] = useState<string>('')

  const items = useMemo(() => ([
  {
    href: '#freelancing',
    label: 'Freelancing Services',
    id: 'freelancing',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0-1.105-.895-2-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h5c1.105 0 2-.895 2-2v-6zM19 7h-5a2 2 0 00-2 2v8a2 2 0 002 2h5c1.105 0 2-.895 2-2V9a2 2 0 00-2-2z" />
      </svg>
    ),
    accent: 'from-teal-600 to-teal-700',
    dropdown: [
      { href: '#web-dev', label: 'Web Development', description: 'Next.js, React, and scalable web apps' },
      { href: '#mobile-apps', label: 'Mobile Apps', description: 'Cross-platform apps with Flutter & React Native' },
      { href: '#uiux', label: 'UI/UX Design', description: 'Modern, user-focused interface design' },
      { href: '#branding', label: 'Branding & Design', description: 'Logo, brand identity, and visuals' },
      { href: '#consulting', label: 'Tech Consulting', description: 'Helping you plan and scale your projects' }
    ]
  },
  {
    href: '#products',
    label: 'Our Products',
    id: 'products',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    accent: 'from-teal-600 to-teal-700',
    dropdown: [
      { href: '#grocery-app', label: 'EasyGrocery', description: 'Smart grocery list & tracking app' },
      { href: '#voice-reminder', label: 'Voice Reminder', description: 'AI-powered grocery & task assistant' },
      { href: '#future-products', label: 'Future Startups', description: 'Upcoming innovative products we’re building' }
    ]
  },
  {
    href: '#about',
    label: 'About',
    id: 'about',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    accent: 'from-teal-600 to-teal-700',
    dropdown: [
      { href: '#company', label: 'Our Company', description: 'Learn more about Clouser' },
      { href: '#mission', label: 'Mission', description: 'Empowering businesses with products & services' },
      { href: '#team', label: 'Our Team', description: 'Meet the people behind Clouser' },
      { href: '#careers', label: 'Careers', description: 'Work with us on exciting projects' },
    ]
  },
  {
    href: '#contact',
    label: 'Contact',
    id: 'contact',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  },
]), [])


  // Track open desktop mega menu for a11y and Escape handling
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const openPanelRef = useRef<HTMLDivElement | null>(null)
  const openContainerRef = useRef<HTMLDivElement | null>(null)
  // Hover intent timers and touch detection
  const openTimerRef = useRef<number | null>(null)
  const closeTimerRef = useRef<number | null>(null)
  const isTouchRef = useRef<boolean>(false)
  // Dynamic horizontal clamping offset for the open dropdown panel
  const [panelOffset, setPanelOffset] = useState(0)

  useEffect(() => {
    const onFirstTouch = () => {
      isTouchRef.current = true
      window.removeEventListener('touchstart', onFirstTouch)
    }
    window.addEventListener('touchstart', onFirstTouch, { passive: true })
    return () => window.removeEventListener('touchstart', onFirstTouch)
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Close on outside click when a panel is open
  useEffect(() => {
    if (!openMenu) return
    const onDown = (e: MouseEvent) => {
      const panel = openPanelRef.current
      const container = openContainerRef.current
      const target = e.target as Node
      if (panel && panel.contains(target)) return
      if (container && container.contains(target)) return
      setOpenMenu(null)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [openMenu])

  // Clamp the open dropdown horizontally within viewport (responsive margins)
  useEffect(() => {
    if (!openMenu) { setPanelOffset(0); return }
    const adjust = () => {
      const container = openContainerRef.current
      const panel = openPanelRef.current
      if (!container || !panel) return
      const vw = window.innerWidth
      // Responsive side margins: mobile 8px, tablet 16px, desktop 24px
      const margin = vw < 640 ? 8 : vw < 1024 ? 16 : 24
      const panelRect = panel.getBoundingClientRect()
      const containerRect = container.getBoundingClientRect()
      const center = containerRect.left + containerRect.width / 2
      const desiredLeft = center - panelRect.width / 2
      let offset = 0
      if (desiredLeft < margin) {
        offset = margin - desiredLeft
      } else if (desiredLeft + panelRect.width > vw - margin) {
        offset = (vw - margin) - (desiredLeft + panelRect.width)
      } else {
        offset = 0
      }
      setPanelOffset(offset)
    }
    adjust()
    window.addEventListener('resize', adjust)
    window.addEventListener('scroll', adjust, { passive: true })
    return () => {
      window.removeEventListener('resize', adjust)
      window.removeEventListener('scroll', adjust)
    }
  }, [openMenu])

  // Focus trap within the open panel
  useEffect(() => {
    if (!openMenu) return
    const panel = openPanelRef.current
    if (!panel) return
    const focusables = Array.from(
      panel.querySelectorAll<HTMLElement>(
        'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el: HTMLElement) => !el.hasAttribute('disabled')) as HTMLElement[]

    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    // Set initial focus if nothing inside is focused
    if (first && !panel.contains(document.activeElement)) first.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || focusables.length === 0) return
      const active = document.activeElement as HTMLElement | null
      if (e.shiftKey) {
        if (active === first || !panel.contains(active)) {
          e.preventDefault()
          last?.focus()
        }
      } else {
        if (active === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    panel.addEventListener('keydown', onKeyDown as any)
    return () => panel.removeEventListener('keydown', onKeyDown as any)
  }, [openMenu])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // apply theme to <html>
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const handler = () => {
      const offsets = items.map(i => {
        const el = document.getElementById(i.id)
        if (!el) return { id: i.id, top: Infinity }
        const rect = el.getBoundingClientRect()
        return { id: i.id, top: Math.abs(rect.top) }
      })
      offsets.sort((a, b) => a.top - b.top)
      const current = offsets[0]?.id
      if (current) setActive(current)
    }
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    window.addEventListener('resize', handler)
    return () => {
      window.removeEventListener('scroll', handler)
      window.removeEventListener('resize', handler)
    }
  }, [items]);

  return (
    <div>
      {/* Top bar with contact info */}
      

      {/* Main navigation */}
      <header className={`fixed  w-full top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all duration-300 ${scrolled ? 'shadow-lg py-2' : 'py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between ${scrolled ? 'h-14' : 'h-16'}`}>
            <Link href="#" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="h-10 w-10 bg-gradient-to-br rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-200">
                  <span className="text-white font-bold text-lg"><LogoLoader/></span>
                </div>
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-white rounded-full animate-pulse"></div>
              </div>
              <div>
             <span className="text-xl font-bold tracking-tight animate-clouser">
  Clouser
</span>

    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Innovative products & expert freelancing.</div>
              </div>
            </Link>
            <nav className="hidden lg:flex items-center gap-1">
              {items.map(i => (
                <div
                  key={i.id}
                  className="relative group"
                  onMouseEnter={() => {
                    if (closeTimerRef.current) {
                      window.clearTimeout(closeTimerRef.current)
                      closeTimerRef.current = null
                    }
                    if (openTimerRef.current) window.clearTimeout(openTimerRef.current)
                    openTimerRef.current = window.setTimeout(() => setOpenMenu(i.id), 120)
                  }}
                  onMouseLeave={() => {
                    if (openTimerRef.current) {
                      window.clearTimeout(openTimerRef.current)
                      openTimerRef.current = null
                    }
                    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
                    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 180)
                  }}
                  onFocus={() => setOpenMenu(i.id)}
                  onBlur={() => setOpenMenu(null)}
                  ref={(el: HTMLDivElement | null) => { if (openMenu === i.id) openContainerRef.current = el }}
                >
                  <Link href={i.href} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${active === i.id
                      ? 'text-ink-500 dark:text-ink-500 bg-ink-500/10 dark:bg-ink-500/10'
                      : 'text-slate-600 dark:text-slate-300 hover:text-ink dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`} aria-haspopup={i.dropdown ? 'menu' : undefined} aria-expanded={i.dropdown ? (openMenu === i.id) : undefined}
                    onClick={(e) => {
                      // On touch devices, tap to open the dropdown first; tap again to navigate
                      if (i.dropdown && isTouchRef.current) {
                        if (openMenu !== i.id) {
                          e.preventDefault()
                          setOpenMenu(i.id)
                        }
                      }
                    }}
                  >
                    <span className={`transition-colors ${active === i.id ? 'text-ink-500 dark:text-ink-500' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'}`}>
                      {i.icon}
                    </span>
                    {i.label}
                    {active === i.id && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-ink-500 dark:bg-ink-500 rounded-full"></div>
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  {i.dropdown && (
                    <div
                      className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-transform duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] transform z-50 w-screen max-w-6xl px-4 will-change-transform
                      ${openMenu === i.id ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'}
                    `}
                      style={{ ['--tw-translate-x' as any]: `calc(-50% + ${openMenu === i.id ? panelOffset : 0}px)` }}
                    >
                      <div
                        className={`relative bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm rounded-xl shadow-2xl ring-1 ring-slate-900/5 dark:ring-white/5 border border-slate-200/70 dark:border-slate-700/60 overflow-hidden w-full transition-all duration-200 ease-out
                        ${openMenu === i.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}
                      `}
                        ref={(el: HTMLDivElement | null) => { if (openMenu === i.id) openPanelRef.current = el }}
                        tabIndex={-1}
                      >
                        {/* Panel top accent bar */}
                        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${i.accent}`} aria-hidden="true" />

                        {/* Subtle panel background gradient and pattern */}
                        <div className="pointer-events-none absolute inset-0">
                          <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 to-white dark:from-slate-800/50 dark:to-slate-900" aria-hidden="true" />
                          <svg className="absolute inset-0 h-full w-full text-slate-900/[0.04] dark:text-white/[0.05] opacity-100 dark:opacity-0" aria-hidden="true" viewBox="0 0 400 400" preserveAspectRatio="none">
                            <defs>
                              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M40 0H0V40" fill="none" stroke="currentColor" strokeWidth="1" />
                              </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#grid)" />
                          </svg>
                        </div>

                        {/* Section header with large icon */}
                        <div className="relative z-10 flex items-center gap-3 px-6 pt-5 pb-3">
                          <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${i.accent} text-white flex items-center justify-center shadow-md`} aria-hidden="true">
                            <span className="[&>svg]:h-7 [&>svg]:w-7 [&>svg]:text-white [&>svg]:stroke-current">{i.icon}</span>
                          </div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">{i.label}</div>
                        </div>
                        <div className="relative z-10 mx-4 mb-1 border-t border-slate-200/70 dark:border-slate-700/60" aria-hidden="true" />

                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-4 p-4" role="menu" aria-label={`${i.label} menu`}>
                          {/* Items area (3 columns on lg) */}
                          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-4">
                            {i.dropdown.map((item, idx) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="group/item relative block h-full rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/60 p-4 hover:border-ink-500 dark:hover:border-ink-500 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500/60 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gradient-to-br hover:from-white hover:to-slate-50/80 dark:hover:from-slate-800/60 dark:hover:to-slate-800 before:absolute before:inset-0 before:rounded-xl before:bg-[radial-gradient(circle_at_30%_20%,rgba(176,0,32,0.08),transparent_60%)] before:opacity-0 group-hover/item:before:opacity-100 before:transition-opacity before:duration-200 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 motion-reduce:transition-none motion-reduce:transform-none"
                                aria-label={item.label}
                                role="menuitem"
                                style={{ transitionDelay: `${idx * 25}ms` }}
                              >
                                <div className="flex items-start gap-3">
                                  {('thumbnail' in item) && (item as any).thumbnail ? (
                                    <img src={(item as any).thumbnail} alt="" className="h-10 w-10 rounded-md object-cover flex-none ring-1 ring-slate-900/5 dark:ring-white/10" />
                                  ) : null}
                                  <div className="min-w-0">
                                    <div className="font-semibold text-slate-900 dark:text-white tracking-tight group-hover/item:text-ink-500 dark:group-hover/item:text-ink-500">
                                      {item.label}
                                    </div>
                                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">
                                      {item.description}
                                    </p>
                                  </div>
                                  <svg className="ml-auto w-4 h-4 flex-none text-slate-300 group-hover/item:text-ink-500 transition-transform duration-200 translate-x-0 group-hover/item:translate-x-0.5 group-hover/item:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                  </svg>
                                </div>
                              </Link>
                            ))}
                          </div>

                          {/* CTA column (visible on lg+) */}
                          <div className="hidden lg:block lg:col-span-1">
                            <div className={`relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-gradient-to-br ${i.accent} text-white shadow-lg`}>
                              <div className="absolute inset-0 opacity-15 pointer-events-none" aria-hidden="true">
                                <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                                  <defs>
                                    <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
                                      <stop offset="0%" stopColor="#fff" />
                                      <stop offset="100%" stopColor="#fff" />
                                    </linearGradient>
                                  </defs>
                                  <circle cx="40" cy="40" r="36" fill="url(#g1)" />
                                  <circle cx="160" cy="80" r="28" fill="url(#g1)" />
                                  <circle cx="110" cy="150" r="34" fill="url(#g1)" />
                                </svg>
                              </div>
                              <div className="relative z-10 p-4 space-y-3">
                                <div className="flex items-center gap-2">
                                  <div className="h-9 w-9 rounded-lg bg-white/15 flex items-center justify-center">
                                    <span className="[&>svg]:h-5 [&>svg]:w-5 text-white">{i.icon}</span>
                                  </div>
                                  <div className="text-sm font-semibold">Expert help</div>
                                </div>
                                <p className="text-sm/6 text-white/90">Need guidance on {i.label.toLowerCase()}? Talk to an engineer for fast, tailored recommendations.</p>
                                <div className="aspect-[4/3] rounded-lg overflow-hidden ring-1 ring-white/20 bg-white/10">
                                  {/* Inline illustration (gears/industry) */}
                                  <svg viewBox="0 0 400 300" className="h-full w-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <defs>
                                      <linearGradient id="ctaGrad" x1="0" x2="1" y1="0" y2="1">
                                        <stop offset="0%" stopColor="rgba(255,255,255,0.7)" />
                                        <stop offset="100%" stopColor="rgba(255,255,255,0.2)" />
                                      </linearGradient>
                                    </defs>
                                    <rect x="0" y="0" width="400" height="300" fill="url(#ctaGrad)" opacity="0.15" />
                                    <g fill="none" stroke="white" strokeOpacity="0.35">
                                      <circle cx="100" cy="150" r="52" />
                                      <circle cx="250" cy="120" r="34" />
                                      <circle cx="310" cy="200" r="26" />
                                      <path d="M60 220h280" />
                                      <path d="M70 235h260" opacity="0.7" />
                                    </g>
                                    <g fill="white" fillOpacity="0.25">
                                      <rect x="140" y="170" width="120" height="14" rx="7" />
                                      <rect x="160" y="190" width="80" height="10" rx="5" />
                                    </g>
                                  </svg>
                                </div>
                                <div className="flex gap-2">
                                  <Link href="#contact" className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-white text-slate-900 px-3 py-2 text-sm font-semibold shadow-sm hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
                                    Talk to an expert
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>


                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
                className="inline-flex items-center justify-center p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
                aria-label="Toggle theme"
                title="Toggle theme"
              >
                {theme === 'dark' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M21.752 15.002A9.718 9.718 0 0112.003 21C6.478 21 2 16.522 2 10.997 2 7.64 3.558 4.68 5.99 2.838a.75.75 0 011.088.86A7.5 7.5 0 0012 18a7.5 7.5 0 007.302-5.078.75.75 0 011.45.08z" /></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M12 2.25a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0V3A.75.75 0 0112 2.25zM12 18a6 6 0 100-12 6 6 0 000 12zM3 12a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zm15 0a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5A.75.75 0 0118 12zM5.47 5.47a.75.75 0 011.06 0l1.06 1.06a.75.75 0 11-1.06 1.06L5.47 6.53a.75.75 0 010-1.06zm10.94 10.94a.75.75 0 011.06 0l1.06 1.06a.75.75 0 11-1.06 1.06l-1.06-1.06a.75.75 0 010-1.06zM5.47 18.53a.75.75 0 010-1.06l1.06-1.06a.75.75 0 111.06 1.06L6.53 18.53a.75.75 0 01-1.06 0zm10.94-10.94a.75.75 0 010-1.06l1.06-1.06a.75.75 0 111.06 1.06l-1.06 1.06a.75.75 0 01-1.06 0z" /></svg>
                )}
              </button>

              <div className="hidden sm:flex items-center gap-2">
                <Link href="tel:+15551234567" className="inline-flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:text-ink-500 dark:hover:text-ink-500 transition">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now
                </Link>
                <Link href="#contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-ink-500 to-ink-700 text-white font-semibold hover:from-ink-700 hover:to-ink-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Get Quote
                </Link>
              </div>

              <button
                onClick={() => setOpen(v => !v)}
                className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
                aria-label="Open menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform duration-200 ${open ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}>
          <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 backdrop-blur">
            <div className="px-4 py-6 space-y-4">
              {items.map(i => (
                <Link
                  key={i.id}
                  href={i.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${active === i.id
                      ? 'text-ink-500 dark:text-ink-500 bg-ink-500/10 dark:bg-ink-500/10'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
                    }`}
                  onClick={() => setOpen(false)}
                >
                  <span className={`transition-colors ${active === i.id ? 'text-ink-500 dark:text-ink-500' : 'text-slate-400'}`}>
                    {i.icon}
                  </span>
                  {i.label}
                </Link>
              ))}

              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
                <Link
                  href="tel:+15551234567"
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition"
                  onClick={() => setOpen(false)}
                >
                  <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call +1 (555) 123-4567
                </Link>

                <Link
                  href="#contact"
                  className="flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-gradient-to-r from-ink-500 to-ink-700 text-white font-semibold shadow-lg"
                  onClick={() => setOpen(false)}
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Get Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  )
}
