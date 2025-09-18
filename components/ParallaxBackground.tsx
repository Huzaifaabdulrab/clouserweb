'use client'

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

interface ParallaxBackgroundProps {
  children?: React.ReactNode
  speed?: number
  className?: string
}

export default function ParallaxBackground({ 
  children, 
  speed = 0.5, 
  className = '' 
}: ParallaxBackgroundProps) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 100}%`])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.6])

  if (reduceMotion) {
    return (
      <div ref={ref} className={`relative overflow-hidden ${className}`}>
        <div className="absolute inset-0">
          {children}
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}

export function ParallaxElement({ 
  children, 
  speed = 0.3,
  direction = 'up',
  className = ''
}: {
  children: React.ReactNode
  speed?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const transforms = {
    up: useTransform(scrollYProgress, [0, 1], ['0%', `${-speed * 100}%`]),
    down: useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 100}%`]),
    left: useTransform(scrollYProgress, [0, 1], ['0%', `${-speed * 100}%`]),
    right: useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 100}%`])
  }

  const styleProps = direction === 'left' || direction === 'right' 
    ? { x: transforms[direction] }
    : { y: transforms[direction] }

  if (reduceMotion) {
    return (
      <div ref={ref} className={`relative ${className}`}>
        <div>{children}</div>
      </div>
    )
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={styleProps}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
