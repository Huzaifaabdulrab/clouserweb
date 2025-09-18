"use client"

import Link from 'next/link'

export default function StickyCTA() {
  return (
    <div className="sm:hidden fixed inset-x-4 bottom-4 z-40">
      <div className="rounded-full shadow-soft bg-ink text-white flex items-center justify-between px-4 py-3">
        <span className="text-sm w-full">Have a project? Let's talk.</span>
        <Link href="#contact" className=" w-full inline-flex items-center px-4 py-2 rounded-full bg-ink-600 text-white text-sm font-medium hover:bg-ink-700 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500/60 ring-offset-2 ring-offset-ink">
          Request a Quote
        </Link>
      </div>
    </div>
  )
}
