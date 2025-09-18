'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

interface AccessibilityContextType {
  reducedMotion: boolean
  highContrast: boolean
  focusVisible: boolean
  announceMessage: (message: string) => void
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined)

export function useAccessibility() {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider')
  }
  return context
}

interface AccessibilityProviderProps {
  children: ReactNode
}

export default function AccessibilityProvider({ children }: AccessibilityProviderProps) {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [highContrast, setHighContrast] = useState(false)
  const [focusVisible, setFocusVisible] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)
    
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handleChange)

    // Check for high contrast preference
    const contrastQuery = window.matchMedia('(prefers-contrast: high)')
    setHighContrast(contrastQuery.matches)
    
    const handleContrastChange = (e: MediaQueryListEvent) => setHighContrast(e.matches)
    contrastQuery.addEventListener('change', handleContrastChange)

    // Focus visible detection
    let hadKeyboardEvent = false
    const keyboardThrottleTimeout = 100

    const onPointerDown = () => {
      hadKeyboardEvent = false
      setFocusVisible(false)
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.altKey || e.ctrlKey) return
      hadKeyboardEvent = true
      setFocusVisible(true)
    }

    const onFocus = () => {
      if (hadKeyboardEvent) {
        setFocusVisible(true)
      }
    }

    const onBlur = () => {
      setFocusVisible(false)
    }

    document.addEventListener('keydown', onKeyDown, true)
    document.addEventListener('mousedown', onPointerDown, true)
    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('touchstart', onPointerDown, true)
    document.addEventListener('focus', onFocus, true)
    document.addEventListener('blur', onBlur, true)

    // Add global CSS for focus indicators
    const style = document.createElement('style')
    style.textContent = `
      .focus-visible {
        outline: 2px solid #2563eb;
        outline-offset: 2px;
        border-radius: 4px;
      }
      
      .focus-visible:focus {
        outline: 2px solid #2563eb;
        outline-offset: 2px;
      }
      
      @media (prefers-contrast: high) {
        .focus-visible {
          outline: 3px solid #000;
          outline-offset: 2px;
        }
        
        .focus-visible:focus {
          outline: 3px solid #000;
          outline-offset: 2px;
        }
      }
      
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
          scroll-behavior: auto !important;
        }
      }
      
      @media (prefers-contrast: high) {
        .bg-white { background-color: #ffffff !important; }
        .bg-slate-50 { background-color: #ffffff !important; }
        .text-slate-600 { color: #000000 !important; }
        .text-slate-500 { color: #333333 !important; }
        .border-slate-200 { border-color: #000000 !important; }
      }
    `
    document.head.appendChild(style)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
      contrastQuery.removeEventListener('change', handleContrastChange)
      document.removeEventListener('keydown', onKeyDown, true)
      document.removeEventListener('mousedown', onPointerDown, true)
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('touchstart', onPointerDown, true)
      document.removeEventListener('focus', onFocus, true)
      document.removeEventListener('blur', onBlur, true)
      document.head.removeChild(style)
    }
  }, [])

  const announceMessage = (message: string) => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.style.position = 'absolute'
    announcement.style.left = '-10000px'
    announcement.style.width = '1px'
    announcement.style.height = '1px'
    announcement.style.overflow = 'hidden'
    announcement.textContent = message
    
    document.body.appendChild(announcement)
    
    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  }

  return (
    <AccessibilityContext.Provider 
      value={{ 
        reducedMotion, 
        highContrast, 
        focusVisible, 
        announceMessage 
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  )
}
