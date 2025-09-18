
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Briefcase,
  ShoppingCart,
  PhoneCall,
  CheckCircle2,
  Award,
  Leaf,
  Shield,
  Plane,
  Building2,
  Zap,
  Clock3,
  TrendingUp,
  MapPin,
  Lock,
  ShieldCheck,
  BadgeCheck,
  Star
} from 'lucide-react'

interface LiveActivity {
  id: string
  type: 'quote' | 'order' | 'consultation'
  company: string
  location: string
  timestamp: Date
  amount?: string
}

const mockActivities: LiveActivity[] = [
  { id: '1', type: 'quote', company: 'Boeing Manufacturing', location: 'Seattle, WA', timestamp: new Date(Date.now() - 2 * 60 * 1000) },
  { id: '2', type: 'order', company: 'General Electric', location: 'Boston, MA', timestamp: new Date(Date.now() - 5 * 60 * 1000), amount: '$45K' },
  { id: '3', type: 'consultation', company: 'Caterpillar Inc.', location: 'Peoria, IL', timestamp: new Date(Date.now() - 8 * 60 * 1000) },
  { id: '4', type: 'quote', company: 'Honeywell Aerospace', location: 'Phoenix, AZ', timestamp: new Date(Date.now() - 12 * 60 * 1000) },
  { id: '5', type: 'order', company: 'Siemens Energy', location: 'Houston, TX', timestamp: new Date(Date.now() - 18 * 60 * 1000), amount: '$78K' }
]

const certifications = [
  { name: 'ISO 9001:2015', description: 'Quality Management Systems', Icon: Award },
  { name: 'ISO 14001', description: 'Environmental Management', Icon: Leaf },
  { name: 'OHSAS 18001', description: 'Occupational Health & Safety', Icon: Shield },
  { name: 'AS9100D', description: 'Aerospace Quality Management', Icon: Plane }
]

const stats = [
  { value: '500+', label: 'Active Clients', Icon: Building2 },
  { value: '99.9%', label: 'Uptime Guarantee', Icon: Zap },
  { value: '24/7', label: 'Support Available', Icon: Clock3 },
  { value: '20+', label: 'Years Experience', Icon: TrendingUp }
]

export default function SocialProof() {
  const [currentActivity, setCurrentActivity] = useState(0)
  const [onlineUsers, setOnlineUsers] = useState(47)

  useEffect(() => {
    // Rotate through activities
    const activityInterval = setInterval(() => {
      setCurrentActivity(prev => (prev + 1) % mockActivities.length)
    }, 4000)

    // Simulate online user count fluctuation
    const userInterval = setInterval(() => {
      setOnlineUsers(prev => prev + Math.floor(Math.random() * 6) - 3)
    }, 15000)

    return () => {
      clearInterval(activityInterval)
      clearInterval(userInterval)
    }
  }, [])

  const formatTimeAgo = (timestamp: Date) => {
    const minutes = Math.floor((Date.now() - timestamp.getTime()) / 60000)
    if (minutes < 1) return 'Just now'
    if (minutes === 1) return '1 minute ago'
    return `${minutes} minutes ago`
  }

  const getActivityText = (activity: LiveActivity) => {
    switch (activity.type) {
      case 'quote':
        return `requested a quote`
      case 'order':
        return `placed an order${activity.amount ? ` for ${activity.amount}` : ''}`
      case 'consultation':
        return `scheduled a consultation`
      default:
        return 'took action'
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'quote': return Briefcase
      case 'order': return ShoppingCart
      case 'consultation': return PhoneCall
      default: return CheckCircle2
    }
  }

  return (
    <div className="space-y-8">
      {/* Live Activity Feed */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-depth-2 p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75"></div>
          </div>
          <h3 className="font-semibold text-slate-900 dark:text-white">Live Activity</h3>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {onlineUsers} users online
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentActivity}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="flex items-start gap-3"
          >
            {(() => {
              const Icon = getActivityIcon(mockActivities[currentActivity].type); return (
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-ink-50 text-ink-700 dark:bg-ink-900/40 dark:text-ink-300">
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.8} />
                </span>
              )
            })()}
            <div className="flex-1">
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <span className="font-medium">{mockActivities[currentActivity].company}</span>
                {' '}
                <span className="text-slate-600 dark:text-slate-400">
                  {getActivityText(mockActivities[currentActivity])}
                </span>
              </p>
              <div className="flex items-center gap-2 mt-1 text-xs text-slate-500 dark:text-slate-500">
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {mockActivities[currentActivity].location}</span>
                <span>•</span>
                <span>{formatTimeAgo(mockActivities[currentActivity].timestamp)}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Trust Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-slate-900 rounded-lg shadow-depth-1 p-4 text-center border border-slate-200 dark:border-slate-700 hover:shadow-depth-2 transition-shadow"
          >
            <div className="mb-2 flex justify-center">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ink-50 text-ink-700 dark:bg-ink-900/40 dark:text-ink-300">
                <stat.Icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
            </div>
            <div className="text-2xl font-bold text-ink-600 dark:text-ink-300 mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Security Badges & Certifications */}
      <div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4 text-center">
          Trusted & Certified
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center group cursor-pointer"
            >
              <div className="mb-2 group-hover:scale-110 transition-transform flex justify-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-ink-50 text-ink-700 dark:bg-ink-900/40 dark:text-ink-300">
                  <cert.Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
              </div>
              <div className="font-medium text-sm text-slate-700 dark:text-slate-300 mb-1">
                {cert.name}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-500">
                {cert.description}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Security Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Lock className="w-4 h-4 text-green-500" />
            SSL Encrypted
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-blue-500" />
            GDPR Compliant
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <BadgeCheck className="w-4 h-4 text-purple-500" />
            SOC 2 Certified
          </div>
        </div>
      </div>

      {/* Recent Customer Testimonial Ticker */}
      <div className="bg-ink-50 dark:bg-ink-900/20 rounded-lg p-4 border border-ink-200 dark:border-ink-800">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-8 h-8 bg-gradient-to-br from-ink-400 to-ink-600 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center text-white text-xs font-bold"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <div className="flex-1">
            <p className="text-sm text-ink-700 dark:text-ink-300">
              <span className="font-medium">Join 500+ companies</span> who trust ShurSales for their industrial needs
            </p>
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            ))}
            <span className="text-sm text-slate-600 dark:text-slate-400 ml-1">4.9/5</span>
          </div>
        </div>
      </div>
    </div>
  )
}
