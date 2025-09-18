"use client"

import { motion } from 'framer-motion'

export default function KpiBand() {
  const stats = [
    { label: 'Years of Experience', value: '35+' },
    { label: 'SKUs Available', value: '1,200+' },
    { label: 'On‑Time In‑Full', value: '99.2%' },
  ]

  return (
    <div className="bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-stretch">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.4 }}
              className={`group relative rounded-xl border border-slate-200/80 dark:border-slate-700/60 bg-white/60 dark:bg-slate-900/40 backdrop-blur shadow-soft hover:shadow-glass transition-all duration-300 hover:-translate-y-0.5 p-6 ${i > 0 ? 'md:border-l md:pl-8' : ''}`}
            >
              <div className="text-4xl font-bold text-ink dark:text-white tracking-tight">{s.value}</div>
              <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
