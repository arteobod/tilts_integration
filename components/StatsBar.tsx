'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { TrendingUp, Users, Radio, Award } from 'lucide-react'

const stats = [
  {
    icon: TrendingUp,
    value: 99.9,
    suffix: '%',
    label: 'Uptime',
    description: 'System reliability',
  },
  {
    icon: Users,
    value: 200,
    suffix: '+',
    label: 'Clients',
    description: 'Across Baltics',
  },
  {
    icon: Radio,
    value: 25,
    suffix: '+',
    label: 'Years',
    description: 'Industry expertise',
  },
  {
    icon: Award,
    value: 50,
    suffix: '+',
    label: 'Partners',
    description: 'Global network',
  },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const stepValue = value / steps
    const stepTime = duration / steps

    let current = 0
    const timer = setInterval(() => {
      current += stepValue
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [isInView, value])

  const displayValue = value % 1 !== 0 ? count.toFixed(1) : Math.floor(count)

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}{suffix}
    </span>
  )
}

export default function StatsBar() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-500/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-electric-500/30 to-transparent" />

      <div ref={containerRef} className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl p-8 md:p-10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex flex-col items-center text-center ${
                  index < stats.length - 1
                    ? 'lg:border-r lg:border-navy-200/30'
                    : ''
                }`}
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric-500/10 to-cyan-500/10 flex items-center justify-center mb-4">
                  <stat.icon className="w-6 h-6 text-electric-500" />
                </div>

                {/* Value */}
                <div className="text-4xl md:text-5xl font-bold text-navy-900 mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <div className="text-lg font-semibold text-navy-700 mb-1">
                  {stat.label}
                </div>

                {/* Description */}
                <div className="font-mono text-xs text-navy-500 uppercase tracking-wider">
                  {stat.description}
                </div>

                {/* Decorative line that draws in */}
                {index < stats.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={isInView ? { scaleY: 1 } : {}}
                    transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
                    className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-20 bg-gradient-to-b from-transparent via-electric-500/30 to-transparent origin-top"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
