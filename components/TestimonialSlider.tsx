"use client"

import { useEffect, useRef, useState } from 'react'

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const slides = 3

  const update = () => {
    const track = trackRef.current
    if (!track) return
    const x = -index * 100
    track.style.transform = `translateX(${x}%)`
  }

  useEffect(() => { update() }, [index])
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides), 6000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className="relative rounded-xl border border-slate-200 dark:border-slate-800 p-6 bg-white/80 dark:bg-slate-900/40 backdrop-blur shadow-soft hover:shadow-glass transition"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
    >
      <div id="testimonialSlides" className="overflow-hidden">
        <div ref={trackRef} className="whitespace-nowrap transition-transform duration-500">
          <div className="inline-block align-top w-full pr-4">
            <blockquote className="text-lg text-ink dark:text-white leading-relaxed">“Clouser has been a dependable partner for our multi-site rollout. Their team responds fast and delivers quality, every time.”</blockquote>
            <div className="mt-4 text-sm text-slate-500 dark:text-slate-400">Operations Manager, National Contractor</div>
          </div>
          <div className="inline-block align-top w-full pr-4">
            <blockquote className="text-lg text-ink dark:text-white leading-relaxed">“Technical support from quoting to delivery made the difference on a critical project timeline.”</blockquote>
            <div className="mt-4 text-sm text-slate-500 dark:text-slate-400">Procurement Lead, Manufacturing</div>
          </div>
          <div className="inline-block align-top w-full pr-4">
            <blockquote className="text-lg text-ink dark:text-white leading-relaxed">“Reliable products, professional service, and great communication.”</blockquote>
            <div className="mt-4 text-sm text-slate-500 dark:text-slate-400">Facilities Director, Utilities</div>
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-2">
        <button
          onClick={() => setIndex((i) => (i - 1 + slides) % slides)}
          className="p-2 rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
          aria-label="Previous testimonial"
        >
          Prev
        </button>
        <button
          onClick={() => setIndex((i) => (i + 1) % slides)}
          className="p-2 rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
          aria-label="Next testimonial"
        >
          Next
        </button>
      </div>
    </div>
  )
}
