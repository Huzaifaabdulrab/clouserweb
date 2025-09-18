'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
  placeholder?: 'blur' | 'empty'
  blurDataURL?: string
  sizes?: string
  fill?: boolean
  quality?: number
  loading?: 'lazy' | 'eager'
  onLoad?: () => void
  onError?: () => void
}

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  placeholder = 'blur',
  blurDataURL,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  fill = false,
  quality = 85,
  loading = 'lazy',
  onLoad,
  onError
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [currentSrc, setCurrentSrc] = useState(src)
  const imgRef = useRef<HTMLImageElement>(null)

  // Generate WebP and AVIF sources
  const generateSources = (originalSrc: string) => {
    if (originalSrc.startsWith('http')) {
      // For external URLs (like Unsplash), use their optimization parameters
      const baseUrl = originalSrc.split('?')[0]
      return {
        avif: `${baseUrl}?fm=avif&q=${quality}&auto=format`,
        webp: `${baseUrl}?fm=webp&q=${quality}&auto=format`,
        fallback: `${baseUrl}?q=${quality}&auto=format`
      }
    } else {
      // For local images, assume they're processed by Next.js
      const basePath = originalSrc.replace(/\.[^/.]+$/, '')
      return {
        avif: `${basePath}.avif`,
        webp: `${basePath}.webp`,
        fallback: originalSrc
      }
    }
  }

  const sources = generateSources(currentSrc)

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (loading === 'eager' || priority) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsLoaded(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1, rootMargin: '50px' }
    )

    if (imgRef.current) {
      observer.observe(imgRef.current)
    }

    return () => observer.disconnect()
  }, [loading, priority])

  const handleLoad = () => {
    setIsLoaded(true)
    onLoad?.()
  }

  const handleError = () => {
    setHasError(true)
    // Fallback to original source if optimized version fails
    if (currentSrc !== src) {
      setCurrentSrc(src)
      setHasError(false)
    } else {
      onError?.()
    }
  }

  // Generate blur placeholder
  const generateBlurDataURL = () => {
    if (blurDataURL) return blurDataURL
    
    // Generate a simple blur placeholder
    return `data:image/svg+xml;base64,${btoa(`
      <svg width="${width || 400}" height="${height || 300}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#f1f5f9;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#e2e8f0;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grad)" />
      </svg>
    `)}`
  }

  if (hasError) {
    return (
      <div 
        className={`bg-slate-100 dark:bg-slate-800 flex items-center justify-center ${className}`}
        style={{ width, height }}
      >
        <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
    )
  }

  return (
    <div ref={imgRef} className={`relative overflow-hidden ${className}`}>
      {/* Modern browsers with picture element for format selection */}
      <picture>
        <source srcSet={sources.avif} type="image/avif" />
        <source srcSet={sources.webp} type="image/webp" />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <Image
            src={sources.fallback}
            alt={alt}
            width={width}
            height={height}
            fill={fill}
            sizes={sizes}
            quality={quality}
            priority={priority}
            placeholder={placeholder}
            blurDataURL={generateBlurDataURL()}
            className="object-cover"
            onLoad={handleLoad}
            onError={handleError}
            loading={loading}
          />
        </motion.div>
      </picture>

      {/* Loading skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
      )}
    </div>
  )
}

// Utility component for responsive images
export function ResponsiveImage({
  src,
  alt,
  aspectRatio = '16/9',
  className = '',
  ...props
}: OptimizedImageProps & { aspectRatio?: string }) {
  return (
    <div className={`relative w-full ${className}`} style={{ aspectRatio }}>
      <OptimizedImage
        src={src}
        alt={alt}
        fill
        className="rounded-lg"
        {...props}
      />
    </div>
  )
}

// Utility for generating responsive image sizes
export const imageSizes = {
  mobile: '(max-width: 640px) 100vw',
  tablet: '(max-width: 1024px) 50vw',
  desktop: '33vw',
  hero: '(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1200px',
  card: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px',
  thumbnail: '(max-width: 640px) 25vw, 150px'
}
