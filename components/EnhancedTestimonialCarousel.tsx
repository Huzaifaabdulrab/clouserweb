'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, PanInfo, useMotionValue, useTransform } from 'framer-motion'
import { useAccessibility } from './AccessibilityProvider'

interface Testimonial {
  id: string
  name: string
  title: string
  company: string
  content: string
  rating: number
  image?: string
  industry: string
  projectValue?: string
  location: string
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    title: 'Operations Director',
    company: 'Boeing Manufacturing',
    content: 'ShurSales transformed our supply chain efficiency. Their industrial solutions reduced our downtime by 40% and saved us over $2M annually.',
    rating: 5,
    industry: 'Aerospace',
    projectValue: '$2.1M',
    location: 'Seattle, WA'
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    title: 'Plant Manager',
    company: 'General Electric',
    content: 'Outstanding service and quality. The team at ShurSales understands our complex requirements and delivers solutions that exceed expectations.',
    rating: 5,
    industry: 'Energy',
    projectValue: '$850K',
    location: 'Boston, MA'
  },
  {
    id: '3',
    name: 'Jennifer Walsh',
    title: 'Procurement Lead',
    company: 'Caterpillar Inc.',
    content: 'Reliable, efficient, and cost-effective. ShurSales has been our trusted partner for over 8 years, consistently delivering on their promises.',
    rating: 5,
    industry: 'Heavy Machinery',
    projectValue: '$1.5M',
    location: 'Peoria, IL'
  },
  {
    id: '4',
    name: 'David Kim',
    title: 'Engineering Manager',
    company: 'Honeywell Aerospace',
    content: 'Their technical expertise and rapid response times are unmatched. ShurSales helped us meet critical deadlines on multiple occasions.',
    rating: 5,
    industry: 'Aerospace',
    projectValue: '$675K',
    location: 'Phoenix, AZ'
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    title: 'Supply Chain Director',
    company: 'Siemens Energy',
    content: 'Exceptional quality control and logistics. Every shipment arrives on time and meets our stringent specifications.',
    rating: 5,
    industry: 'Energy',
    projectValue: '$1.2M',
    location: 'Houston, TX'
  }
]

export default function EnhancedTestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const { reducedMotion, announceMessage } = useAccessibility()
  const containerRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const opacity = useTransform(x, [-200, 0, 200], [0.5, 1, 0.5])

  useEffect(() => {
    if (!isAutoPlaying || reducedMotion) return

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, reducedMotion])

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50

    if (info.offset.x > threshold) {
      // Dragged right - go to previous
      setCurrentIndex(prev => prev === 0 ? testimonials.length - 1 : prev - 1)
    } else if (info.offset.x < -threshold) {
      // Dragged left - go to next
      setCurrentIndex(prev => (prev + 1) % testimonials.length)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    announceMessage(`Showing testimonial ${index + 1} of ${testimonials.length}`)
  }

  const goToPrevious = () => {
    const newIndex = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1
    setCurrentIndex(newIndex)
    announceMessage(`Previous testimonial: ${newIndex + 1} of ${testimonials.length}`)
  }

  const goToNext = () => {
    const newIndex = (currentIndex + 1) % testimonials.length
    setCurrentIndex(newIndex)
    announceMessage(`Next testimonial: ${newIndex + 1} of ${testimonials.length}`)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <div
      className="relative max-w-4xl mx-auto"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials carousel"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
          What Our Clients Say
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Trusted by industry leaders worldwide
        </p>
      </div>

      {/* Main Carousel */}
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-depth-3 border border-slate-200 dark:border-slate-700"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            style={{ x, opacity }}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{
              duration: reducedMotion ? 0 : 0.5,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="p-8 md:p-12 cursor-grab active:cursor-grabbing"
          >
            {/* Quote Icon */}
            <div className="flex justify-center mb-6">
              <svg className="w-12 h-12 text-ink-500 dark:text-ink-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
              </svg>
            </div>

            {/* Content */}
            <blockquote className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 text-center mb-8 leading-relaxed">
              "{currentTestimonial.content}"
            </blockquote>

            {/* Rating */}
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-6 h-6 ${i < currentTestimonial.rating ? 'text-yellow-400' : 'text-slate-300 dark:text-slate-600'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Author Info */}
            <div className="text-center">
              <div className="font-bold text-lg text-slate-900 dark:text-white mb-1">
                {currentTestimonial.name}
              </div>
              <div className="text-slate-600 dark:text-slate-400 mb-2">
                {currentTestimonial.title} at {currentTestimonial.company}
              </div>
              <div className="flex items-center justify-center gap-4 text-sm text-slate-500 dark:text-slate-500">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a2 2 0 114 0 2 2 0 01-4 0zm8-2a2 2 0 100 4 2 2 0 000-4z" clipRule="evenodd" />
                  </svg>
                  {currentTestimonial.industry}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {currentTestimonial.location}
                </span>
                {currentTestimonial.projectValue && (
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                    </svg>
                    {currentTestimonial.projectValue}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white dark:bg-slate-800 shadow-depth-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
          aria-label="Previous testimonial"
        >
          <svg className="w-5 h-5 text-slate-600 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white dark:bg-slate-800 shadow-depth-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
          aria-label="Next testimonial"
        >
          <svg className="w-5 h-5 text-slate-600 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-6 gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900 ${index === currentIndex
              ? 'bg-ink-500 dark:bg-ink-400 scale-125'
              : 'bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500'
              }`}
            aria-label={`Go to testimonial ${index + 1}`}
            aria-current={index === currentIndex ? 'true' : undefined}
          />
        ))}
      </div>

      {/* Auto-play Control */}
      <div className="flex justify-center mt-4">
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
          aria-label={isAutoPlaying ? 'Pause auto-play' : 'Resume auto-play'}
        >
          {isAutoPlaying ? (
            <>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Pause
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              Play
            </>
          )}
        </button>
      </div>
    </div>
  )
}
