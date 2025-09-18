'use client'

import { motion } from 'framer-motion'

interface LoadingSkeletonProps {
  variant?: 'card' | 'text' | 'avatar' | 'image' | 'button'
  width?: string
  height?: string
  className?: string
  count?: number
}

const shimmerVariants = {
  initial: { x: '-100%' },
  animate: { x: '100%' }
}

const Shimmer = () => (
  <motion.div
    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
    variants={shimmerVariants}
    initial="initial"
    animate="animate"
    transition={{
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  />
)

export default function LoadingSkeleton({
  variant = 'text',
  width = 'w-full',
  height = 'h-4',
  className = '',
  count = 1
}: LoadingSkeletonProps) {
  const baseClasses = `relative overflow-hidden bg-slate-200 dark:bg-slate-700 rounded animate-pulse ${className}`

  const getVariantClasses = () => {
    switch (variant) {
      case 'card':
        return 'w-full h-48 rounded-xl'
      case 'text':
        return `${width} ${height}`
      case 'avatar':
        return 'w-12 h-12 rounded-full'
      case 'image':
        return 'w-full h-64 rounded-lg'
      case 'button':
        return 'w-32 h-10 rounded-lg'
      default:
        return `${width} ${height}`
    }
  }

  const skeletonElement = (
    <div className={`${baseClasses} ${getVariantClasses()}`}>
      <Shimmer />
    </div>
  )

  if (count === 1) {
    return skeletonElement
  }

  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 }}
        >
          {skeletonElement}
        </motion.div>
      ))}
    </div>
  )
}

// Preset skeleton components
export const CardSkeleton = () => (
  <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900">
    <div className="flex items-center gap-4 mb-4">
      <LoadingSkeleton variant="avatar" />
      <LoadingSkeleton variant="text" width="w-32" height="h-6" />
    </div>
    <LoadingSkeleton variant="text" count={3} className="mb-2" />
    <LoadingSkeleton variant="button" className="mt-4" />
  </div>
)

export const ServiceCardSkeleton = () => (
  <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900">
    <div className="flex items-center gap-4 mb-4">
      <LoadingSkeleton width="w-12" height="h-12" className="rounded-lg" />
      <LoadingSkeleton variant="text" width="w-40" height="h-6" />
    </div>
    <LoadingSkeleton variant="text" count={2} className="mb-2" />
  </div>
)
