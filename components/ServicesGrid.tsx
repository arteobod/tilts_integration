'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Tv, ArrowUpRight, CheckCircle } from 'lucide-react'
import Link from 'next/link'

const clientTypes = [
  'Television & Telecommunication Companies',
  'TV & Radio Broadcasting Centers',
  'Cable TV Operators',
  'Production & Post-Production Companies',
  'Computer Graphics & Animation Studios',
]

const serviceHighlights = [
  { label: 'Years Experience', value: '25+' },
  { label: 'Projects Completed', value: '500+' },
  { label: 'Partner Brands', value: '36+' },
]

export default function ServicesGrid() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="services" className="relative py-16 overflow-hidden">
      {/* Section background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric-50/30 to-transparent" />

      <div ref={sectionRef} className="relative max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-4"
          >
            <span className="font-mono text-xs text-electric-600 uppercase tracking-wider">
              Our Expertise
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-navy-900 mb-4"
          >
            Comprehensive <span className="text-gradient">Solutions</span>
          </motion.h2>
        </div>

        {/* Main Service Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-3xl p-8 md:p-10 overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Side - Title & Description */}
            <div className="lg:w-1/2">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-600 p-3 mb-6">
                <Tv className="w-full h-full text-white" />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-navy-900 mb-4">
                Television, Broadcasting & Telecommunications
              </h3>

              <p className="text-navy-600 leading-relaxed mb-6">
                Complete end-to-end solutions for television production, radio broadcasting,
                and telecommunications infrastructure. From initial consultation and system
                design to installation, integration, and ongoing support.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {serviceHighlights.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="text-center p-3 bg-navy-50/50 rounded-xl"
                  >
                    <div className="text-2xl font-bold text-electric-600">{item.value}</div>
                    <div className="text-xs text-navy-500 font-medium">{item.label}</div>
                  </motion.div>
                ))}
              </div>

              <Link
                href="/inquiry"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-electric-500/25 transition-all"
              >
                Learn more
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Right Side - Client Types */}
            <div className="lg:w-1/2 lg:pl-8 lg:border-l border-navy-100">
              <h4 className="text-sm font-semibold text-navy-500 uppercase tracking-wider mb-4">
                Our Clients
              </h4>
              <ul className="space-y-3">
                {clientTypes.map((client, index) => (
                  <motion.li
                    key={client}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-electric-500 flex-shrink-0" />
                    <span className="text-navy-700">{client}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
