'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAccessibility } from './AccessibilityProvider'
import Modal from './Modal'

interface ConfigOption {
  id: string
  name: string
  description: string
  price: number
  image?: string
  specifications?: Record<string, string>
}

interface ConfigStep {
  id: string
  title: string
  description: string
  required: boolean
  options: ConfigOption[]
  multiSelect?: boolean
}

const configuratorSteps: ConfigStep[] = [
  {
    id: 'category',
    title: 'Equipment Category',
    description: 'Select the type of industrial equipment you need',
    required: true,
    options: [
      {
        id: 'pumps',
        name: 'Industrial Pumps',
        description: 'Centrifugal, positive displacement, and specialty pumps',
        price: 0,
        specifications: { 'Flow Rate': 'Up to 5000 GPM', 'Pressure': 'Up to 3000 PSI' }
      },
      {
        id: 'valves',
        name: 'Control Valves',
        description: 'Ball, gate, globe, and specialty control valves',
        price: 0,
        specifications: { 'Size Range': '1/2" to 48"', 'Pressure Class': 'Up to 2500#' }
      },
      {
        id: 'motors',
        name: 'Electric Motors',
        description: 'AC/DC motors, servo motors, and variable frequency drives',
        price: 0,
        specifications: { 'Power Range': '1 HP to 500 HP', 'Voltage': '120V to 4160V' }
      },
      {
        id: 'compressors',
        name: 'Air Compressors',
        description: 'Rotary screw, reciprocating, and centrifugal compressors',
        price: 0,
        specifications: { 'CFM Range': '25 to 2000 CFM', 'Pressure': 'Up to 250 PSI' }
      }
    ]
  },
  {
    id: 'specifications',
    title: 'Technical Specifications',
    description: 'Define your technical requirements',
    required: true,
    options: [
      {
        id: 'standard',
        name: 'Standard Duty',
        description: 'General industrial applications',
        price: 0,
        specifications: { 'Duty Cycle': 'Continuous', 'Environment': 'Indoor' }
      },
      {
        id: 'heavy',
        name: 'Heavy Duty',
        description: 'Demanding industrial environments',
        price: 1500,
        specifications: { 'Duty Cycle': 'Continuous Heavy', 'Environment': 'Indoor/Outdoor' }
      },
      {
        id: 'hazardous',
        name: 'Hazardous Location',
        description: 'Explosion-proof and intrinsically safe',
        price: 3500,
        specifications: { 'Rating': 'Class I Div 1', 'Certification': 'UL/CSA' }
      }
    ]
  },
  {
    id: 'materials',
    title: 'Material Construction',
    description: 'Select materials based on your application',
    required: true,
    options: [
      {
        id: 'carbon_steel',
        name: 'Carbon Steel',
        description: 'Standard industrial applications',
        price: 0,
        specifications: { 'Corrosion Resistance': 'Standard', 'Temperature': 'Up to 400°F' }
      },
      {
        id: 'stainless_steel',
        name: 'Stainless Steel 316',
        description: 'Corrosive environments and food grade',
        price: 2800,
        specifications: { 'Corrosion Resistance': 'Excellent', 'Temperature': 'Up to 800°F' }
      },
      {
        id: 'hastelloy',
        name: 'Hastelloy C-276',
        description: 'Severe corrosive applications',
        price: 8500,
        specifications: { 'Corrosion Resistance': 'Superior', 'Temperature': 'Up to 1200°F' }
      }
    ]
  },
  {
    id: 'accessories',
    title: 'Accessories & Options',
    description: 'Add optional accessories and features',
    required: false,
    multiSelect: true,
    options: [
      {
        id: 'monitoring',
        name: 'Condition Monitoring',
        description: 'Vibration and temperature sensors with IoT connectivity',
        price: 1200,
        specifications: { 'Connectivity': '4G/WiFi', 'Sensors': 'Vibration, Temperature' }
      },
      {
        id: 'vfd',
        name: 'Variable Frequency Drive',
        description: 'Energy-efficient speed control',
        price: 2500,
        specifications: { 'Efficiency': '>95%', 'Control': 'Vector Control' }
      },
      {
        id: 'enclosure',
        name: 'Weather Protection',
        description: 'NEMA 4X outdoor enclosure',
        price: 800,
        specifications: { 'Rating': 'NEMA 4X', 'Material': 'Stainless Steel' }
      },
      {
        id: 'warranty',
        name: 'Extended Warranty',
        description: '5-year comprehensive coverage',
        price: 1500,
        specifications: { 'Coverage': '5 Years', 'Support': '24/7 Technical' }
      }
    ]
  }
]

export default function ProductConfigurator() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [selections, setSelections] = useState<Record<string, string[]>>({})
  const [totalPrice, setTotalPrice] = useState(0)
  const { announceMessage } = useAccessibility()

  useEffect(() => {
    calculateTotalPrice()
  }, [selections])

  const calculateTotalPrice = () => {
    let total = 15000 // Base price

    Object.entries(selections).forEach(([stepId, optionIds]) => {
      const step = configuratorSteps.find(s => s.id === stepId)
      if (step) {
        optionIds.forEach(optionId => {
          const option = step.options.find(o => o.id === optionId)
          if (option) {
            total += option.price
          }
        })
      }
    })

    setTotalPrice(total)
  }

  const handleOptionSelect = (stepId: string, optionId: string, multiSelect = false) => {
    setSelections(prev => {
      const current = prev[stepId] || []

      if (multiSelect) {
        const newSelection = current.includes(optionId)
          ? current.filter(id => id !== optionId)
          : [...current, optionId]
        return { ...prev, [stepId]: newSelection }
      } else {
        return { ...prev, [stepId]: [optionId] }
      }
    })
  }

  const canProceed = () => {
    const currentStepData = configuratorSteps[currentStep]
    if (!currentStepData.required) return true

    const stepSelections = selections[currentStepData.id] || []
    return stepSelections.length > 0
  }

  const nextStep = () => {
    if (currentStep < configuratorSteps.length - 1) {
      setCurrentStep(prev => prev + 1)
      announceMessage(`Step ${currentStep + 2}: ${configuratorSteps[currentStep + 1].title}`)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
      announceMessage(`Step ${currentStep}: ${configuratorSteps[currentStep - 1].title}`)
    }
  }

  const resetConfigurator = () => {
    setCurrentStep(0)
    setSelections({})
    setTotalPrice(0)
    announceMessage('Configuration reset')
  }

  const generateQuote = () => {
    const config = {
      selections,
      totalPrice,
      timestamp: new Date().toISOString(),
      quoteId: `QT-${Date.now()}`
    }

    // In a real app, this would send to backend
    console.log('Quote generated:', config)
    announceMessage(`Quote generated for $${totalPrice.toLocaleString()}`)

    // Close configurator and show success
    setIsOpen(false)
    alert(`Quote ${config.quoteId} generated! Total: $${totalPrice.toLocaleString()}\n\nA sales representative will contact you within 24 hours.`)
  }

  const currentStepData = configuratorSteps[currentStep]
  const progress = ((currentStep + 1) / configuratorSteps.length) * 100

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-ink-600 to-ink-700 hover:from-ink-700 hover:to-ink-800 text-white font-semibold rounded-xl shadow-depth-2 hover:shadow-depth-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Configure Equipment
      </motion.button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Industrial Equipment Configurator"
        size="xl"
      >
        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
              <span>Step {currentStep + 1} of {configuratorSteps.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-ink-500 to-ink-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Step Content */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {currentStepData.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {currentStepData.description}
              </p>
            </div>

            {/* Options */}
            <div className="grid gap-4">
              {currentStepData.options.map((option) => {
                const isSelected = (selections[currentStepData.id] || []).includes(option.id)

                return (
                  <motion.div
                    key={option.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${isSelected
                      ? 'border-ink-500 bg-ink-50 dark:bg-ink-900/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    onClick={() => handleOptionSelect(currentStepData.id, option.id, currentStepData.multiSelect)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected
                            ? 'border-ink-500 bg-ink-500'
                            : 'border-slate-300 dark:border-slate-600'
                            }`}>
                            {isSelected && (
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">
                            {option.name}
                          </h4>
                        </div>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 ml-8">
                          {option.description}
                        </p>
                        {option.specifications && (
                          <div className="mt-2 ml-8">
                            <div className="grid grid-cols-2 gap-2 text-xs">
                              {Object.entries(option.specifications).map(([key, value]) => (
                                <div key={key} className="flex justify-between">
                                  <span className="text-slate-500">{key}:</span>
                                  <span className="text-slate-700 dark:text-slate-300">{value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-slate-900 dark:text-white">
                          {option.price > 0 ? `+$${option.price.toLocaleString()}` : 'Included'}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Price Summary */}
          <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-slate-900 dark:text-white">
                Estimated Total:
              </span>
              <span className="text-2xl font-bold text-ink-600 dark:text-ink-300">
                ${totalPrice.toLocaleString()}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              *Final pricing may vary based on specific requirements and quantities
            </p>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-4 border-t border-slate-200 dark:border-slate-700">
            <div className="flex gap-2">
              <button
                onClick={prevStep}
                disabled={currentStep === 0}
                className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
                type="button"
              >
                ← Previous
              </button>
              <button
                onClick={resetConfigurator}
                className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
                type="button"
              >
                Reset
              </button>
            </div>

            <div className="flex gap-3">
              {currentStep < configuratorSteps.length - 1 ? (
                <button
                  onClick={nextStep}
                  disabled={!canProceed()}
                  className="px-6 py-2 bg-ink-600 hover:bg-ink-700 text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={generateQuote}
                  disabled={!canProceed()}
                  className="px-6 py-2 bg-ink-600 hover:bg-ink-700 text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                >
                  Generate Quote
                </button>
              )}
            </div>
          </div>
        </div>
      </Modal>
    </>
  )
}
