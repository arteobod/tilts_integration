'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Building2, Zap, Globe, Shield } from 'lucide-react'
import Link from 'next/link'

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Parallax Background Elements */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px'
          }}
        />

        {/* Floating tech elements */}
        <motion.div
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-[10%] glass-card w-20 h-20 rounded-2xl flex items-center justify-center"
        >
          <Globe className="w-8 h-8 text-electric-500" />
        </motion.div>

        <motion.div
          animate={{
            y: [20, -20, 20],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 right-[15%] glass-card w-16 h-16 rounded-2xl flex items-center justify-center"
        >
          <Zap className="w-6 h-6 text-cyan-500" />
        </motion.div>

        <motion.div
          animate={{
            y: [-15, 25, -15],
            rotate: [0, 8, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/3 left-[20%] glass-card w-14 h-14 rounded-2xl flex items-center justify-center"
        >
          <Shield className="w-5 h-5 text-electric-600" />
        </motion.div>
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center"
      >
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-sm font-medium text-navy-700">
            Baltic&apos;s Leading Broadcast Integrator
          </span>
          <span className="font-mono text-xs text-navy-500">since 2001</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="text-navy-900">Connecting</span>
          <br />
          <span className="text-gradient">the Future</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-navy-600 mb-10 leading-relaxed"
        >
          Pioneering television, broadcasting, and telecommunications solutions
          for enterprise clients across the Baltic region and beyond.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#services"
            className="glow-button group relative px-8 py-4 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold rounded-xl overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore Solutions
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>

          <Link
            href="/company"
            className="group flex items-center gap-3 px-8 py-4 text-navy-700 font-semibold hover:text-electric-600 transition-colors"
          >
            <span className="w-12 h-12 glass-card rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <Building2 className="w-5 h-5 text-electric-500" />
            </span>
            About Company
          </Link>
        </motion.div>

        {/* Technical Specs Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 pt-8 border-t border-navy-200/50"
        >
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-mono text-electric-500">01</span>
              <span className="text-navy-600">System Integration</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-electric-500">02</span>
              <span className="text-navy-600">TV Broadcasting</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-electric-500">03</span>
              <span className="text-navy-600">Telecommunications</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-navy-300 rounded-full flex justify-center pt-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-electric-500 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
