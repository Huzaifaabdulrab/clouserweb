'use client'

import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { ReactNode } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  href?: string
  onClick?: () => void
  strength?: number
  disabled?: boolean
}

export default function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  strength = 0.3,
  disabled = false
}: MagneticButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (disabled) return

    const element = href ? anchorRef.current : buttonRef.current
    if (!element) return

    const { clientX, clientY } = e
    const { left, top, width, height } = element.getBoundingClientRect()
    const centerX = left + width / 2
    const centerY = top + height / 2

    const deltaX = (clientX - centerX) * strength
    const deltaY = (clientY - centerY) * strength

    setPosition({ x: deltaX, y: deltaY })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  const baseClasses = `
    relative inline-flex items-center justify-center
    transition-all duration-300 ease-out
    transform-gpu will-change-transform
    ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
    rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900
    ${className}
  `

  const motionProps = {
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: position.x, y: position.y },
    transition: { type: 'spring', stiffness: 400, damping: 30 },
    whileHover: disabled ? {} : { scale: 1.05 },
    whileTap: disabled ? {} : { scale: 0.95 }
  }

  if (href) {
    return (
      <motion.a
        {...motionProps}
        ref={anchorRef}
        href={href}
        className={baseClasses}
      >
        <motion.span
          className="relative z-10"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.span>
      </motion.a>
    )
  }

  return (
    <motion.button
      {...motionProps}
      ref={buttonRef}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      <motion.span
        className="relative z-10"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.span>
    </motion.button>
  )
}
