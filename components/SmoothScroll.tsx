'use client'

import { useEffect } from 'react'

export default function SmoothScroll() {
  useEffect(() => {
    // Enhanced smooth scrolling for anchor links
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault()
        const targetId = target.getAttribute('href')?.substring(1)
        const targetElement = targetId ? document.getElementById(targetId) : null
        
        if (targetElement) {
          const headerOffset = 80 // Account for sticky header
          const elementPosition = targetElement.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          })

          // Add a subtle highlight effect to the target section
          targetElement.style.transition = 'background-color 0.3s ease'
          targetElement.style.backgroundColor = 'rgba(37, 99, 235, 0.05)'
          
          setTimeout(() => {
            targetElement.style.backgroundColor = ''
          }, 1000)
        }
      }
    }

    // Add scroll progress indicator
    const createScrollProgress = () => {
      const progressBar = document.createElement('div')
      progressBar.id = 'scroll-progress'
      progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        ////background: linear-gradient(90deg, #2563eb, #06b6d4);
      background: linear-gradient(90deg, #1f6b64, #33aba3);
        z-index: 9999;
        transition: width 0.1s ease;
      `
      document.body.appendChild(progressBar)

      const updateProgress = () => {
        const scrollTop = window.pageYOffset
        const docHeight = document.body.scrollHeight - window.innerHeight
        const scrollPercent = (scrollTop / docHeight) * 100
        progressBar.style.width = `${scrollPercent}%`
      }

      window.addEventListener('scroll', updateProgress, { passive: true })
      
      return () => {
        window.removeEventListener('scroll', updateProgress)
        progressBar.remove()
      }
    }

    document.addEventListener('click', handleAnchorClick)
    const cleanupProgress = createScrollProgress()

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      cleanupProgress()
    }
  }, [])

  return null
}
