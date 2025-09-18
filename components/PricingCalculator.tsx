'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAccessibility } from './AccessibilityProvider'

interface PricingTier {
  id: string
  name: string
  basePrice: number
  description: string
  features: string[]
  multipliers: {
    quantity: number[]
    urgency: number
    complexity: number
  }
}

const pricingTiers: PricingTier[] = [
  {
    id: 'standard',
    name: 'Standard Service',
    basePrice: 5000,
    description: 'Regular delivery and standard specifications',
    features: [
      'Standard delivery (4-6 weeks)',
      'Basic quality assurance',
      'Email support',
      'Standard warranty (1 year)'
    ],
    multipliers: {
      quantity: [1, 0.95, 0.9, 0.85, 0.8], // 1, 2-5, 6-10, 11-25, 26+
      urgency: 1,
      complexity: 1
    }
  },
  {
    id: 'premium',
    name: 'Premium Service',
    basePrice: 8500,
    description: 'Expedited delivery with enhanced quality control',
    features: [
      'Expedited delivery (2-3 weeks)',
      'Enhanced quality assurance',
      'Phone & email support',
      'Extended warranty (2 years)',
      'Installation guidance'
    ],
    multipliers: {
      quantity: [1, 0.93, 0.87, 0.82, 0.75],
      urgency: 1.2,
      complexity: 1.1
    }
  },
  {
    id: 'enterprise',
    name: 'Enterprise Service',
    basePrice: 15000,
    description: 'Priority service with dedicated support',
    features: [
      'Priority delivery (1-2 weeks)',
      'Premium quality assurance',
      '24/7 dedicated support',
      'Comprehensive warranty (5 years)',
      'On-site installation',
      'Training included',
      'Preventive maintenance'
    ],
    multipliers: {
      quantity: [1, 0.9, 0.82, 0.75, 0.7],
      urgency: 1.5,
      complexity: 1.3
    }
  }
]

const complexityOptions = [
  { id: 'simple', name: 'Standard Configuration', multiplier: 1, description: 'Off-the-shelf products' },
  { id: 'moderate', name: 'Custom Configuration', multiplier: 1.3, description: 'Modified specifications' },
  { id: 'complex', name: 'Engineered Solution', multiplier: 1.8, description: 'Custom design required' },
  { id: 'critical', name: 'Mission Critical', multiplier: 2.5, description: 'Aerospace/nuclear grade' }
]

const urgencyOptions = [
  { id: 'standard', name: 'Standard Timeline', multiplier: 1, description: '4-8 weeks delivery' },
  { id: 'expedited', name: 'Expedited', multiplier: 1.25, description: '2-4 weeks delivery' },
  { id: 'rush', name: 'Rush Order', multiplier: 1.6, description: '1-2 weeks delivery' },
  { id: 'emergency', name: 'Emergency', multiplier: 2.2, description: 'Within 1 week' }
]

export default function PricingCalculator() {
  const [selectedTier, setSelectedTier] = useState(pricingTiers[0])
  const [quantity, setQuantity] = useState(1)
  const [complexity, setComplexity] = useState(complexityOptions[0])
  const [urgency, setUrgency] = useState(urgencyOptions[0])
  const [totalPrice, setTotalPrice] = useState(0)
  const [breakdown, setBreakdown] = useState<any>({})
  const { announceMessage } = useAccessibility()

  useEffect(() => {
    calculatePrice()
  }, [selectedTier, quantity, complexity, urgency])

  const calculatePrice = () => {
    const basePrice = selectedTier.basePrice

    // Quantity discount
    let quantityMultiplier = 1
    if (quantity >= 26) quantityMultiplier = selectedTier.multipliers.quantity[4]
    else if (quantity >= 11) quantityMultiplier = selectedTier.multipliers.quantity[3]
    else if (quantity >= 6) quantityMultiplier = selectedTier.multipliers.quantity[2]
    else if (quantity >= 2) quantityMultiplier = selectedTier.multipliers.quantity[1]

    const complexityMultiplier = complexity.multiplier
    const urgencyMultiplier = urgency.multiplier

    const subtotal = basePrice * quantity * quantityMultiplier
    const complexityAdjustment = subtotal * (complexityMultiplier - 1)
    const urgencyAdjustment = subtotal * (urgencyMultiplier - 1)

    const total = subtotal + complexityAdjustment + urgencyAdjustment

    setTotalPrice(total)
    setBreakdown({
      basePrice,
      quantity,
      quantityMultiplier,
      subtotal,
      complexityAdjustment,
      urgencyAdjustment,
      total
    })
  }

  const getQuantityDiscount = () => {
    if (quantity >= 26) return '20% volume discount'
    if (quantity >= 11) return '15% volume discount'
    if (quantity >= 6) return '10% volume discount'
    if (quantity >= 2) return '5% volume discount'
    return 'No volume discount'
  }

  const handleTierChange = (tier: PricingTier) => {
    setSelectedTier(tier)
    announceMessage(`Selected ${tier.name}`)
  }

  const handleQuantityChange = (value: number) => {
    setQuantity(Math.max(1, value))
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-depth-3 border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div className="bg-gradient-to-r from-ink-700 to-ink-600 p-6 text-white">
        <h3 className="text-2xl font-bold mb-2">Interactive Pricing Calculator</h3>
        <p className="text-ink-100">Get instant pricing for your industrial equipment needs</p>
      </div>

      <div className="p-6 space-y-8">
        {/* Service Tier Selection */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Service Level</h4>
          <div className="grid md:grid-cols-3 gap-4">
            {pricingTiers.map((tier) => (
              <motion.div
                key={tier.id}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${selectedTier.id === tier.id
                  ? 'border-ink-500 bg-ink-50 dark:bg-ink-900/20'
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                onClick={() => handleTierChange(tier)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-4 h-4 rounded-full border-2 ${selectedTier.id === tier.id
                    ? 'border-ink-500 bg-ink-500'
                    : 'border-slate-300 dark:border-slate-600'
                    }`}>
                    {selectedTier.id === tier.id && (
                      <div className="w-2 h-2 bg-white rounded-full m-0.5" />
                    )}
                  </div>
                  <h5 className="font-semibold text-slate-900 dark:text-white">{tier.name}</h5>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{tier.description}</p>
                <div className="text-lg font-bold text-ink-600 dark:text-ink-300">
                  ${tier.basePrice.toLocaleString()}
                </div>
                <div className="text-xs text-slate-500">base price</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quantity Input */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Quantity</h4>
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-slate-300 dark:border-slate-600 rounded-lg">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                className="p-3 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
                aria-label="Decrease quantity"
                aria-controls="quantity-input"
                type="button"
                disabled={quantity <= 1}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <label htmlFor="quantity-input" className="sr-only">Quantity</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                className="w-20 p-3 text-center border-0 bg-transparent focus:outline-none focus:ring-0"
                id="quantity-input"
                min="1"
                max="999"
              />
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                className="p-3 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
                aria-label="Increase quantity"
                aria-controls="quantity-input"
                type="button"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
            </div>
            <div className="text-sm text-ink-600 dark:text-ink-300 font-medium">
              {getQuantityDiscount()}
            </div>
          </div>
        </div>

        {/* Complexity Selection */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Project Complexity</h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {complexityOptions.map((option) => (
              <motion.button
                key={option.id}
                onClick={() => setComplexity(option)}
                className={`p-3 text-left border-2 rounded-lg transition-all ${complexity.id === option.id
                  ? 'border-ink-500 bg-ink-50 dark:bg-ink-900/20'
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="font-medium text-slate-900 dark:text-white text-sm">{option.name}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">{option.description}</div>
                <div className="text-xs text-ink-600 dark:text-ink-300 mt-1">
                  {option.multiplier > 1 ? `+${Math.round((option.multiplier - 1) * 100)}%` : 'Included'}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Urgency Selection */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Delivery Timeline</h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {urgencyOptions.map((option) => (
              <motion.button
                key={option.id}
                onClick={() => setUrgency(option)}
                className={`p-3 text-left border-2 rounded-lg transition-all ${urgency.id === option.id
                  ? 'border-ink-500 bg-ink-50 dark:bg-ink-900/20'
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="font-medium text-slate-900 dark:text-white text-sm">{option.name}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">{option.description}</div>
                <div className="text-xs text-ink-600 dark:text-ink-300 mt-1">
                  {option.multiplier > 1 ? `+${Math.round((option.multiplier - 1) * 100)}%` : 'Standard rate'}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 space-y-4">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Price Breakdown</h4>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Base price × {quantity}</span>
              <span className="text-slate-900 dark:text-white">
                ${(breakdown.basePrice * breakdown.quantity).toLocaleString()}
              </span>
            </div>

            {breakdown.quantityMultiplier < 1 && (
              <div className="flex justify-between text-ink-600 dark:text-ink-300">
                <span>Volume discount</span>
                <span>-${((breakdown.basePrice * breakdown.quantity) * (1 - breakdown.quantityMultiplier)).toLocaleString()}</span>
              </div>
            )}

            {breakdown.complexityAdjustment > 0 && (
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Complexity adjustment</span>
                <span className="text-slate-900 dark:text-white">
                  +${breakdown.complexityAdjustment.toLocaleString()}
                </span>
              </div>
            )}

            {breakdown.urgencyAdjustment > 0 && (
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Expedited delivery</span>
                <span className="text-slate-900 dark:text-white">
                  +${breakdown.urgencyAdjustment.toLocaleString()}
                </span>
              </div>
            )}
          </div>

          <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-slate-900 dark:text-white">
                Estimated Total:
              </span>
              <span className="text-2xl font-bold text-ink-600 dark:text-ink-300">
                ${totalPrice.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
              *Final pricing subject to technical review and may include additional costs for special requirements
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <motion.button
              className="flex-1 bg-ink-600 hover:bg-ink-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const config = { selectedTier, quantity, complexity, urgency, totalPrice }
                console.log('Quote requested:', config)
                announceMessage(`Quote requested for $${totalPrice.toLocaleString()}`)
                alert(`Quote requested!\n\nTotal: $${totalPrice.toLocaleString()}\nA sales representative will contact you within 2 hours.`)
              }}
            >
              Request Quote
            </motion.button>
            <motion.button
              className="px-6 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const config = { selectedTier, quantity, complexity, urgency, totalPrice }
                navigator.clipboard.writeText(`ShurSales Quote Estimate: $${totalPrice.toLocaleString()}\n\nService: ${selectedTier.name}\nQuantity: ${quantity}\nComplexity: ${complexity.name}\nDelivery: ${urgency.name}`)
                announceMessage('Quote details copied to clipboard')
              }}
            >
              Copy Details
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}
