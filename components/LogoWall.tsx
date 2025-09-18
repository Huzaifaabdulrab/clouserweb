"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'

const logos = [
  { src: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=400&auto=format&fit=crop', alt: 'Manufacturing Partner', name: 'TechCorp' },
  { src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400&auto=format&fit=crop', alt: 'Industrial Solutions', name: 'IndustrialPro' },
  { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=400&auto=format&fit=crop', alt: 'Energy Systems', name: 'PowerFlow' },
  { src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=400&auto=format&fit=crop', alt: 'Construction Leader', name: 'BuildMax' },
  { src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop', alt: 'Aerospace Systems', name: 'AeroTech' },
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop', alt: 'Utilities Corp', name: 'GridWorks' },
]

export default function LogoWall() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6"
      >
        {logos.map((logo, i) => (
          <div key={i} className="relative aspect-[3/2] overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 group hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
            <Image
              src={logo.src}
              alt={logo.alt}
              fill
              className="object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/90 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-xs font-medium text-slate-700 text-center">{logo.name}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
