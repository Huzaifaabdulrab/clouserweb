"use client"

import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'
import { Building2, Factory, Zap, Plane, Wrench, ShieldCheck, Flame } from 'lucide-react'

export default function IndustriesGrid() {
  const items = [
    {
      icon: <Flame className="h-6 w-6" strokeWidth={1.8} />,
      title: 'ink Departments & First Responders',
      description: 'Representation of leading ink equipment brands with direct procurement for departments and agencies.',
      gradient: 'from-ink-600 to-ink-400',
      slug: 'ink-departments'
    },
    {
      icon: <Building2 className="h-6 w-6" strokeWidth={1.6} />,
      title: 'Construction & Infrastructure',
      description: 'High-performance products for heavy-duty applications and field reliability.',
      gradient: 'from-orange-500 to-red-500',
      slug: 'construction-infrastructure'
    },
    {
      icon: <Factory className="h-6 w-6" strokeWidth={1.6} />,
      title: 'Manufacturing',
      description: 'Precision solutions to keep production lines moving safely and efficiently.',
      gradient: 'from-blue-500 to-indigo-500',
      slug: 'manufacturing'
    },
    {
      icon: <Zap className="h-6 w-6" strokeWidth={1.6} />,
      title: 'Utilities & Energy',
      description: 'Durable components for critical infrastructure and harsh environments.',
      gradient: 'from-yellow-500 to-orange-500',
      slug: 'utilities-energy'
    },
    {
      icon: <Plane className="h-6 w-6" strokeWidth={1.6} />,
      title: 'Aerospace & Defense',
      description: 'Quality and compliance for mission-critical operations.',
      gradient: 'from-purple-500 to-pink-500',
      slug: 'aerospace-defense'
    },
    {
      icon: <Wrench className="h-6 w-6" strokeWidth={1.6} />,
      title: 'OEM & MRO',
      description: 'Sourcing, kitting, and technical support tailored to your workflow.',
      gradient: 'from-green-500 to-teal-500',
      slug: 'oem-mro'
    },
    {
      icon: <ShieldCheck className="h-6 w-6" strokeWidth={1.6} />,
      title: 'Safety & Compliance',
      description: 'Trusted products that meet rigorous standards and audits.',
      gradient: 'from-red-500 to-pink-500',
      slug: 'safety-compliance'
    }
  ]

  return (
    <AnimatedSection
      className="mt-10 grid gap-6 lg:gap-10 sm:grid-cols-2 lg:grid-cols-3"
      stagger
      staggerDelay={0.15}
      delay={0.4}
    >
      {items.map((service, index) => (
        <motion.article
          key={service.slug}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.45, delay: index * 0.08 }}
          className="group relative h-full flex flex-col rounded-2xl overflow-hidden border ring-1 ring-slate-200/80 dark:ring-slate-700/60 border-transparent p-6 lg:p-7 bg-gradient-to-br from-white/80 to-white/60 dark:from-slate-900/60 dark:to-slate-800/40 backdrop-blur hover:from-white/90 hover:to-white/70 dark:hover:from-slate-900/70 dark:hover:to-slate-800/60 hover:shadow-soft dark:hover:shadow-glass transition-all duration-300 motion-safe:transition-transform motion-safe:hover:-translate-y-1 motion-safe:transform-gpu hover:ring-ink-200/60 dark:hover:ring-ink-400/30"
        >
          <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${service.gradient}`} aria-hidden />
          <div className="flex items-center gap-4">
            <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${service.gradient} text-white grid place-content-center text-xl transition-transform duration-300 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-3 shadow-none group-hover:shadow-[0_0_28px_rgba(220,38,38,0.35)]`}>{service.icon}</div>
            <h3 className="text-ink dark:text-white font-semibold text-lg transition-colors group-hover:text-ink-600 dark:group-hover:text-ink-400">{service.title}</h3>
          </div>
          <p className="mt-4 text-slate-600 dark:text-slate-300 text-sm leading-relaxed min-h-[56px]">{service.description}</p>
          <div className="mt-4 inline-flex items-center gap-2 text-ink-700 dark:text-ink-300 opacity-80 group-hover:opacity-100 transition-all duration-200 translate-x-0 group-hover:translate-x-0.5">
            <span className="text-sm font-medium">Learn more</span>
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          </div>
          <a
            aria-label={`Learn more about ${service.title}`}
            href={`/industries/${service.slug}`}
            className="absolute inset-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
          />
        </motion.article>
      ))}
    </AnimatedSection>
  )
}
