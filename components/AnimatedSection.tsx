'use client'

import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { ReactNode, useEffect, useState } from 'react'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade'
  duration?: number
  stagger?: boolean
  staggerDelay?: number
}

const variants = {
  up: {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  },
  down: {
    hidden: { opacity: 0, y: -60 },
    visible: { opacity: 1, y: 0 }
  },
  left: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 }
  },
  right: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 }
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }
}

export default function AnimatedSection({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.6,
  stagger = false,
  staggerDelay = 0.1
}: AnimatedSectionProps) {
  const { ref, hasIntersected } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '-50px'
  })

  // Hydration guard to avoid server/client markup mismatches
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger ? staggerDelay : 0,
        delayChildren: delay
      }
    }
  }

  const itemVariants = variants[direction]

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={hasIntersected ? "visible" : "hidden"}
      variants={stagger ? containerVariants : itemVariants}
      transition={{
        duration,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: stagger ? 0 : delay
      }}
    >
      {stagger ? (
        Array.isArray(children) ? (
          children.map((child, index) => (
            <motion.div key={index} variants={itemVariants}>
              {child}
            </motion.div>
          ))
        ) : (
          <motion.div variants={itemVariants}>
            {children}
          </motion.div>
        )
      ) : (
        children
      )}
    </motion.div>
  )
}
