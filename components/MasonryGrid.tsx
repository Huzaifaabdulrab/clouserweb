'use client'

import { useState, useEffect, useRef, ReactNode } from 'react'
import { motion } from 'framer-motion'

interface MasonryGridProps {
  children: ReactNode[]
  columns?: number
  gap?: number
  className?: string
  breakpoints?: {
    sm?: number
    md?: number
    lg?: number
    xl?: number
  }
}

export default function MasonryGrid({
  children,
  columns = 3,
  gap = 16,
  className = '',
  breakpoints = { sm: 1, md: 2, lg: 3, xl: 4 }
}: MasonryGridProps) {
  const [columnCount, setColumnCount] = useState(columns)
  const [columnHeights, setColumnHeights] = useState<number[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth
      let newColumns = columns

      if (width < 640 && breakpoints.sm) newColumns = breakpoints.sm
      else if (width < 768 && breakpoints.md) newColumns = breakpoints.md
      else if (width < 1024 && breakpoints.lg) newColumns = breakpoints.lg
      else if (width >= 1280 && breakpoints.xl) newColumns = breakpoints.xl

      setColumnCount(newColumns)
      setColumnHeights(new Array(newColumns).fill(0))
    }

    updateColumns()
    window.addEventListener('resize', updateColumns)
    return () => window.removeEventListener('resize', updateColumns)
  }, [columns, breakpoints])

  const getShortestColumnIndex = () => {
    return columnHeights.indexOf(Math.min(...columnHeights))
  }

  const organizeItems = () => {
    const columns: ReactNode[][] = Array.from({ length: columnCount }, () => [])
    const heights = new Array(columnCount).fill(0)

    children.forEach((child, index) => {
      const shortestColumnIndex = heights.indexOf(Math.min(...heights))
      columns[shortestColumnIndex].push(child)
      // Estimate height - in real implementation, you'd measure actual heights
      heights[shortestColumnIndex] += 200 + Math.random() * 100
    })

    return columns
  }

  const organizedColumns = organizeItems()

  return (
    <div
      ref={containerRef}
      className={`grid ${className}`}
      style={{
        gridTemplateColumns: `repeat(${columnCount}, 1fr)`,
        gap: `${gap}px`
      }}
    >
      {organizedColumns.map((column, columnIndex) => (
        <div key={columnIndex} className="flex flex-col" style={{ gap: `${gap}px` }}>
          {column.map((item, itemIndex) => (
            <motion.div
              key={`${columnIndex}-${itemIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: (columnIndex * 0.1) + (itemIndex * 0.05),
                duration: 0.3
              }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  )
}

// CSS Grid Masonry using native CSS (for modern browsers)
export function CSSMasonryGrid({
  children,
  className = '',
  gap = 16
}: {
  children: ReactNode[]
  className?: string
  gap?: number
}) {
  return (
    <div
      className={`masonry-grid ${className}`}
      style={{
        columns: 'auto 300px',
        columnGap: `${gap}px`,
        columnFill: 'balance'
      }}
    >
      {children.map((child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05, duration: 0.3 }}
          style={{
            breakInside: 'avoid',
            marginBottom: `${gap}px`,
            display: 'inline-block',
            width: '100%'
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  )
}

// Industry showcase using masonry layout
export function IndustryShowcase() {
  const industries = [
    {
      title: 'Aerospace & Defense',
      description: 'Precision components for aircraft engines, landing gear, and defense systems.',
      image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400&h=300&fit=crop',
      stats: { projects: '150+', clients: '25', value: '$50M+' },
      height: 'h-80'
    },
    {
      title: 'Oil & Gas',
      description: 'Reliable equipment for upstream, midstream, and downstream operations.',
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=400&h=250&fit=crop',
      stats: { projects: '200+', clients: '40', value: '$120M+' },
      height: 'h-64'
    },
    {
      title: 'Power Generation',
      description: 'Critical components for nuclear, coal, gas, and renewable energy facilities.',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=350&fit=crop',
      stats: { projects: '85+', clients: '15', value: '$75M+' },
      height: 'h-96'
    },
    {
      title: 'Chemical Processing',
      description: 'Corrosion-resistant solutions for harsh chemical environments.',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=280&fit=crop',
      stats: { projects: '120+', clients: '30', value: '$65M+' },
      height: 'h-72'
    },
    {
      title: 'Mining & Minerals',
      description: 'Heavy-duty equipment for extraction and processing operations.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=320&fit=crop',
      stats: { projects: '95+', clients: '20', value: '$85M+' },
      height: 'h-88'
    },
    {
      title: 'Water Treatment',
      description: 'Pumps, valves, and filtration systems for municipal and industrial water.',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=260&fit=crop',
      stats: { projects: '180+', clients: '50', value: '$45M+' },
      height: 'h-68'
    }
  ]

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Industries We Serve
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            From aerospace to water treatment, we deliver specialized solutions across diverse industrial sectors
          </p>
        </div>

        <MasonryGrid
          columns={3}
          gap={24}
          breakpoints={{ sm: 1, md: 2, lg: 3, xl: 3 }}
          className="max-w-6xl mx-auto"
        >
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              className={`bg-white dark:bg-slate-800 rounded-xl shadow-depth-2 overflow-hidden hover:shadow-depth-3 transition-all duration-300 ${industry.height}`}
              whileHover={{ y: -4 }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={industry.image}
                  alt={industry.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {industry.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  {industry.description}
                </p>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <div className="text-center">
                    <div className="text-lg font-bold text-ink-600 dark:text-ink-300">
                      {industry.stats.projects}
                    </div>
                    <div className="text-xs text-slate-500">Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-ink-600 dark:text-ink-300">
                      {industry.stats.clients}
                    </div>
                    <div className="text-xs text-slate-500">Clients</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-ink-600 dark:text-ink-300">
                      {industry.stats.value}
                    </div>
                    <div className="text-xs text-slate-500">Value</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </MasonryGrid>
      </div>
    </section>
  )
}
