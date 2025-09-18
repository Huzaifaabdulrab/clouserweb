'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAccessibility } from './AccessibilityProvider'

interface ContactFormData {
  name: string
  email: string
  company: string
  phone: string
  industry: string
  projectType: string
  budget: string
  timeline: string
  message: string
}

interface FormErrors {
  [key: string]: string
}

const industries = [
  'Construction & Infrastructure',
  'Manufacturing',
  'Utilities & Energy',
  'Aerospace & Defense',
  'OEM & MRO',
  'Safety & Compliance',
  'Oil & Gas',
  'Mining',
  'Transportation',
  'Other'
]

const projectTypes = [
  'Product Sourcing',
  'Technical Consultation',
  'Custom Solution',
  'Maintenance & Repair',
  'Compliance & Safety',
  'Emergency Supply',
  'Other'
]

const budgetRanges = [
  'Under $10K',
  '$10K - $50K',
  '$50K - $100K',
  '$100K - $500K',
  '$500K+',
  'Prefer not to say'
]

const timelines = [
  'Immediate (< 1 week)',
  'Urgent (1-4 weeks)',
  'Standard (1-3 months)',
  'Planned (3-6 months)',
  'Future (6+ months)'
]

export default function SmartContactForm() {
  const { announceMessage, focusVisible, reducedMotion } = useAccessibility()
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    industry: '',
    projectType: '',
    budget: '',
    timeline: '',
    message: ''
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [activeSuggestion, setActiveSuggestion] = useState(-1)
  const [liveMessage, setLiveMessage] = useState('')

  const formRef = useRef<HTMLFormElement>(null)
  const totalSteps = 3

  // Real-time validation
  const validateField = (name: keyof ContactFormData, value: string): string => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required'
        if (value.trim().length < 2) return 'Name must be at least 2 characters'
        return ''

      case 'email':
        if (!value.trim()) return 'Email is required'
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value)) return 'Please enter a valid email address'
        return ''

      case 'company':
        if (!value.trim()) return 'Company name is required'
        return ''

      case 'phone':
        if (!value.trim()) return 'Phone number is required'
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) return 'Please enter a valid phone number'
        return ''

      case 'industry':
        if (!value) return 'Please select an industry'
        return ''

      case 'message':
        if (!value.trim()) return 'Message is required'
        if (value.trim().length < 10) return 'Message must be at least 10 characters'
        return ''

      default:
        return ''
    }
  }

  const handleInputChange = (name: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))

    // Real-time validation
    if (touched[name as string]) {
      const error = validateField(name, value)
      setErrors(prev => ({ ...prev, [name]: error }))
    }

    // Auto-suggestions for company field
    if (name === 'company' && value.length > 2) {
      // Mock company suggestions (in real app, this would be an API call)
      const mockSuggestions = [
        'General Electric',
        'Boeing',
        'Caterpillar Inc.',
        'Honeywell',
        'Siemens',
        'ABB Group',
        'Emerson Electric',
        'Schneider Electric'
      ].filter(company =>
        company.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(mockSuggestions.slice(0, 5))
    } else {
      setSuggestions([])
    }
  }

  const handleBlur = (name: keyof ContactFormData) => {
    setTouched(prev => ({ ...prev, [name]: true }))
    const error = validateField(name, formData[name])
    setErrors(prev => ({ ...prev, [name]: error }))
  }

  const validateStep = (step: number): boolean => {
    let stepFields: (keyof ContactFormData)[] = []

    switch (step) {
      case 1:
        stepFields = ['name', 'email', 'company', 'phone']
        break
      case 2:
        stepFields = ['industry', 'projectType']
        break
      case 3:
        stepFields = ['message']
        break
    }

    const stepErrors: FormErrors = {}
    let isValid = true

    stepFields.forEach(field => {
      const error = validateField(field, formData[field])
      if (error) {
        stepErrors[field] = error
        isValid = false
      }
    })

    setErrors(prev => ({ ...prev, ...stepErrors }))
    setTouched(prev => {
      const newTouched = { ...prev }
      stepFields.forEach(field => {
        newTouched[field] = true
      })
      return newTouched
    })

    return isValid
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      const next = Math.min(currentStep + 1, totalSteps)
      setCurrentStep(next)
      const msg = `Step ${next} of ${totalSteps}`
      announceMessage(msg)
      setLiveMessage(msg)
    }
  }

  const prevStep = () => {
    const prev = Math.max(currentStep - 1, 1)
    setCurrentStep(prev)
    const msg = `Step ${prev} of ${totalSteps}`
    announceMessage(msg)
    setLiveMessage(msg)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateStep(currentStep)) return

    setIsSubmitting(true)
    announceMessage('Submitting your request...')
    setLiveMessage('Submitting your request...')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      setIsSuccess(true)
      announceMessage('Thank you! Your request has been submitted successfully. We will contact you within 24 hours.')
      setLiveMessage('Thank you! Your request has been submitted successfully. We will contact you within 24 hours.')

      // Reset form after success
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          industry: '',
          projectType: '',
          budget: '',
          timeline: '',
          message: ''
        })
        setCurrentStep(1)
        setIsSuccess(false)
        setErrors({})
        setTouched({})
        setLiveMessage('Reset to step 1')
      }, 3000)

    } catch (error) {
      announceMessage('There was an error submitting your request. Please try again.')
      setLiveMessage('There was an error submitting your request. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent, suggestions: string[]) => {
    if (suggestions.length === 0) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setActiveSuggestion(prev =>
          prev < suggestions.length - 1 ? prev + 1 : 0
        )
        break
      case 'ArrowUp':
        e.preventDefault()
        setActiveSuggestion(prev =>
          prev > 0 ? prev - 1 : suggestions.length - 1
        )
        break
      case 'Enter':
        if (activeSuggestion >= 0) {
          e.preventDefault()
          handleInputChange('company', suggestions[activeSuggestion])
          setSuggestions([])
          setActiveSuggestion(-1)
        }
        break
      case 'Escape':
        setSuggestions([])
        setActiveSuggestion(-1)
        break
    }
  }

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center p-8 bg-ink-50 border border-ink-200 rounded-xl"
      >
        <div className="w-16 h-16 bg-ink-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-ink-800 mb-2">Request Submitted Successfully!</h3>
        <p className="text-ink-600">Thank you for your interest. We'll contact you within 24 hours.</p>
      </motion.div>
    )
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-depth-3 p-8 border border-slate-200 dark:border-slate-700">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
            Step {currentStep} of {totalSteps}
          </span>
          <span className="text-sm text-slate-500 dark:text-slate-500">
            {Math.round((currentStep / totalSteps) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-ink-500 to-ink-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
            transition={{ duration: reducedMotion ? 0 : 0.3 }}
          />
        </div>
      </div>

      {/* Local live region for announcements (visually hidden) */}
      <div aria-live="polite" aria-atomic="true" role="status" className="sr-only">
        {liveMessage}
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-ink dark:text-white mb-4">Contact Information</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 min-h-[44px] ${errors.name && touched.name
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-500 shadow-focus-ring-error'
                        : 'border-slate-300 dark:border-slate-600 focus:border-ink-500 focus:ring-ink-500 shadow-focus-ring'
                        } ${focusVisible ? 'focus-visible' : ''}`}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
                      aria-invalid={errors.name && touched.name ? 'true' : 'false'}
                    />
                    {errors.name && touched.name && (
                      <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 min-h-[44px] ${errors.email && touched.email
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-500 shadow-focus-ring-error'
                        : 'border-slate-300 dark:border-slate-600 focus:border-ink-500 focus:ring-ink-500 shadow-focus-ring'
                        } ${focusVisible ? 'focus-visible' : ''}`}
                      placeholder="Enter your email address"
                      autoComplete="email"
                      aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                      aria-invalid={errors.email && touched.email ? 'true' : 'false'}
                    />
                    {errors.email && touched.email && (
                      <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="relative">
                    <label htmlFor="company" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Company Name *
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      onBlur={() => handleBlur('company')}
                      onKeyDown={(e) => handleKeyDown(e, suggestions)}
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 min-h-[44px] ${errors.company && touched.company
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-500 shadow-focus-ring-error'
                        : 'border-slate-300 dark:border-slate-600 focus:border-ink-500 focus:ring-ink-500 shadow-focus-ring'
                        } ${focusVisible ? 'focus-visible' : ''}`}
                      placeholder="Enter your company name"
                      autoComplete="organization"
                      aria-describedby={errors.company && touched.company ? 'company-error' : undefined}
                      aria-invalid={errors.company && touched.company ? 'true' : 'false'}
                    />

                    {/* Auto-complete suggestions */}
                    {suggestions.length > 0 && (
                      <ul className="absolute z-10 w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg mt-1 shadow-lg max-h-48 overflow-y-auto">
                        {suggestions.map((suggestion, index) => (
                          <li
                            key={suggestion}
                            className={`px-4 py-2 cursor-pointer transition-colors ${index === activeSuggestion
                              ? 'bg-ink-50 dark:bg-ink-900 text-ink-700 dark:text-ink-300'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-700'
                              }`}
                            onClick={() => {
                              handleInputChange('company', suggestion)
                              setSuggestions([])
                              setActiveSuggestion(-1)
                            }}
                          >
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    )}

                    {errors.company && touched.company && (
                      <p id="company-error" className="mt-1 text-sm text-red-600" role="alert">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 min-h-[44px] ${errors.phone && touched.phone
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-500 shadow-focus-ring-error'
                        : 'border-slate-300 dark:border-slate-600 focus:border-ink-500 focus:ring-ink-500 shadow-focus-ring'
                        } ${focusVisible ? 'focus-visible' : ''}`}
                      placeholder="Enter your phone number"
                      autoComplete="tel"
                      aria-describedby={errors.phone && touched.phone ? 'phone-error' : undefined}
                      aria-invalid={errors.phone && touched.phone ? 'true' : 'false'}
                    />
                    {errors.phone && touched.phone && (
                      <p id="phone-error" className="mt-1 text-sm text-red-600" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-ink dark:text-white mb-4">Project Details</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="industry" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Industry *
                    </label>
                    <select
                      id="industry"
                      value={formData.industry}
                      onChange={(e) => handleInputChange('industry', e.target.value)}
                      onBlur={() => handleBlur('industry')}
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 min-h-[44px] ${errors.industry && touched.industry
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-500 shadow-focus-ring-error'
                        : 'border-slate-300 dark:border-slate-600 focus:border-ink-500 focus:ring-ink-500 shadow-focus-ring'
                        } ${focusVisible ? 'focus-visible' : ''}`}
                      aria-describedby={errors.industry && touched.industry ? 'industry-error' : undefined}
                      aria-invalid={errors.industry && touched.industry ? 'true' : 'false'}
                    >
                      <option value="">Select your industry</option>
                      {industries.map(industry => (
                        <option key={industry} value={industry}>{industry}</option>
                      ))}
                    </select>
                    {errors.industry && touched.industry && (
                      <p id="industry-error" className="mt-1 text-sm text-red-600" role="alert">
                        {errors.industry}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => handleInputChange('projectType', e.target.value)}
                      onBlur={() => handleBlur('projectType')}
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 min-h-[44px] ${errors.projectType && touched.projectType
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-500 shadow-focus-ring-error'
                        : 'border-slate-300 dark:border-slate-600 focus:border-ink-500 focus:ring-ink-500 shadow-focus-ring'
                        } ${focusVisible ? 'focus-visible' : ''}`}
                      aria-describedby={errors.projectType && touched.projectType ? 'projectType-error' : undefined}
                      aria-invalid={errors.projectType && touched.projectType ? 'true' : 'false'}
                    >
                      <option value="">Select project type</option>
                      {projectTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    {errors.projectType && touched.projectType && (
                      <p id="projectType-error" className="mt-1 text-sm text-red-600" role="alert">
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Budget Range (Optional)
                    </label>
                    <select
                      id="budget"
                      value={formData.budget}
                      onChange={(e) => handleInputChange('budget', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 focus:border-ink-500 focus:ring-ink-500 transition-all duration-200 min-h-[44px]"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map(range => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="timeline" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Timeline (Optional)
                    </label>
                    <select
                      id="timeline"
                      value={formData.timeline}
                      onChange={(e) => handleInputChange('timeline', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 focus:border-ink-500 focus:ring-ink-500 transition-all duration-200 min-h-[44px]"
                    >
                      <option value="">Select timeline</option>
                      {timelines.map(timeline => (
                        <option key={timeline} value={timeline}>{timeline}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-ink dark:text-white mb-4">Project Details</h3>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Project Description *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 resize-none ${errors.message && touched.message
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-500 shadow-focus-ring-error'
                      : 'border-slate-300 dark:border-slate-600 focus:border-ink-500 focus:ring-ink-500 shadow-focus-ring'
                      } ${focusVisible ? 'focus-visible' : ''}`}
                    placeholder="Please describe your project requirements, specifications, or any specific questions you have..."
                    aria-describedby={errors.message && touched.message ? 'message-error' : undefined}
                    aria-invalid={errors.message && touched.message ? 'true' : 'false'}
                  />
                  {errors.message && touched.message && (
                    <p id="message-error" className="mt-1 text-sm text-red-600" role="alert">
                      {errors.message}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    {formData.message.length}/500 characters
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                  <h4 className="font-medium text-slate-900 dark:text-white mb-2">What happens next?</h4>
                  <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                    <li>• We'll review your request within 2 business hours</li>
                    <li>• A technical specialist will contact you within 24 hours</li>
                    <li>• We'll provide a detailed quote and timeline</li>
                    <li>• All information is kept strictly confidential</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 min-h-[44px] ${currentStep === 1
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
              } ${focusVisible ? 'focus-visible' : ''}`}
            aria-label="Go to previous step"
          >
            Previous
          </button>

          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={nextStep}
              className={`px-6 py-3 rounded-lg font-medium bg-ink-600 text-white hover:bg-ink-700 transition-all duration-200 min-h-[44px] ${focusVisible ? 'focus-visible' : ''}`}
              aria-label="Go to next step"
            >
              Next Step
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 min-h-[44px] ${isSubmitting
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-ink-600 hover:bg-ink-700'
                } text-white ${focusVisible ? 'focus-visible' : ''}`}
              aria-label="Submit contact form"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Submitting...
                </span>
              ) : (
                'Submit Request'
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
