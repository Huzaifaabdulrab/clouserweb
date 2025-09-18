"use client"

import Image from 'next/image'
import { Factory, Wrench, Users, ArrowRight } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-24">
      {/* Premium background: subtle mesh + gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white dark:from-slate-950 dark:via-slate-925 dark:to-slate-900" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden>
            <defs>
              <radialGradient id="rg" cx="50%" cy="35%" r="65%">
                <stop offset="0%" stopColor="rgb(59,130,246)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#rg)" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text column */}
          <AnimatedSection direction="up" delay={0.1} className="order-2 lg:order-1">
            <div className="max-w-xl">
              <div>
                <h2 className="text-ink dark:text-white text-3xl sm:text-4xl font-extrabold tracking-tight">
                  About Clouser
                </h2>
                <div className="mt-2 h-1.5 w-28 bg-gradient-to-r from-ink-700 via-ink-600 to-ink-400 rounded-full" />
                <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-ink-700/80 dark:text-ink-300/80">
                  Supplying industrial-grade reliability since 1975
                </p>
              </div>

              <p className="mt-6 text-slate-600 dark:text-slate-300 leading-7 max-w-prose">
                We represent leading <span className="text-ink-700 dark:text-ink-300 font-semibold">ink equipment brands</span>
                and supply departments with compliant, dependable solutions. From sourcing and kitting to
                technical guidance, our team helps operations run safer and faster across demanding applications.
              </p>
              <div className="mt-3">
                <a href="/about" className="inline-flex items-center gap-1 text-ink-700 dark:text-ink-300 font-medium hover:underline rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900">
                  Our history
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <ul className="mt-6 space-y-3">
                <li className="group flex items-start gap-3 rounded-lg p-2 -m-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition">
                  <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ink-50 text-ink-700 dark:bg-ink-900/40 dark:text-ink-300">
                    <Factory className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">Industrial expertise</div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Deep domain knowledge across manufacturing, energy, and aerospace.</p>
                  </div>
                </li>
                <li className="group flex items-start gap-3 rounded-lg p-2 -m-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition">
                  <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ink-50 text-ink-700 dark:bg-ink-900/40 dark:text-ink-300">
                    <Wrench className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">Engineered reliability</div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Products and kitting designed for uptime and safety compliance.</p>
                  </div>
                </li>
                <li className="group flex items-start gap-3 rounded-lg p-2 -m-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition">
                  <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ink-50 text-ink-700 dark:bg-ink-900/40 dark:text-ink-300">
                    <Users className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">Partner-first service</div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Responsive support from specialists who understand your workflow.</p>
                  </div>
                </li>
              </ul>

              <div className="mt-7">
                <a
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3 bg-gradient-to-r from-ink-700 via-ink-600 to-ink-500 text-white font-semibold shadow-depth-2 hover:shadow-depth-3 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500/60 ring-offset-2 ring-offset-white dark:ring-offset-slate-900"
                >
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Image column */}
          <AnimatedSection direction="up" delay={0.15} className="order-1 lg:order-2">
            <div className="relative">
              <div className="relative overflow-hidden rounded-xl shadow-2xl ring-1 ring-slate-200/70 dark:ring-slate-700/60">
                {/* Overlay gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink-600/20 via-transparent to-ink-400/20" />
                <Image
                  src="/images/about-industrial.jpg"
                  alt="Clouser industrial solutions and control systems"
                  width={900}
                  height={700}
                  className="h-auto w-full object-cover"
                  priority={false}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nOTAwJyBoZWlnaHQ9JzcwMCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9J2cnIHgxPScwJyB4Mj0nMScgeTE9JzAnIHkyPScxJz48c3RvcCBvZmZzZXQ9JzAlJyBzdG9wLWNvbG9yPScjZTVlOWYyJy8+PHN0b3Agb2Zmc2V0PScxMDAlJyBzdG9wLWNvbG9yPScjZTdlZmY3Jy8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9JzkwMCcgaGVpZ2h0PSc3MDAnIGZpbGw9J3VybCgjZyknLz48L3N2Zz4="
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
