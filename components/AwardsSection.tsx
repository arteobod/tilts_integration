'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Zap, ScanEye, Trophy } from 'lucide-react'

const trustedBrands = [
  { name: 'FOX', logo: 'FOX' },
  { name: 'EPIX', logo: 'EPIX' },
  { name: 'SonyLIV', logo: 'SONYLIV' },
  { name: 'Cengage', logo: 'CENGAGE' },
  { name: 'Glo', logo: 'GLO' },
]

function AnimatedProgress() {
  const [progress, setProgress] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + 4
        })
      }, 30)
      return () => clearInterval(interval)
    }, 500)

    return () => clearTimeout(timer)
  }, [isInView])

  return (
    <div ref={ref} className="relative mt-6">
      {/* Progress bar background */}
      <div className="h-3 rounded-full bg-navy-100 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
          className="h-full rounded-full bg-gradient-to-r from-electric-500 via-cyan-400 to-electric-500 relative"
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
        </motion.div>
      </div>
      {/* Labels */}
      <div className="flex justify-between mt-2 text-xs font-mono text-navy-500">
        <span>Standard</span>
        <span className="text-electric-600 font-semibold">25x Accelerated</span>
      </div>
    </div>
  )
}

function GradientBorderCard({
  children,
  className = '',
  delay = 0
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className={`relative group ${className}`}
    >
      {/* Gradient border */}
      <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-electric-500 via-amber-400 to-electric-600 opacity-50 group-hover:opacity-100 transition-opacity duration-500 blur-[1px]" />

      {/* Card content */}
      <div className="relative h-full rounded-3xl bg-white/80 backdrop-blur-xl p-6 md:p-8 overflow-hidden">
        {/* Subtle inner glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-400/10 to-transparent rounded-bl-full pointer-events-none" />
        {children}
      </div>
    </motion.div>
  )
}

export default function AwardsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/30 via-transparent to-transparent" />

      {/* Floating golden particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 left-1/4 w-4 h-4 bg-amber-400/20 rounded-full blur-sm"
        />
        <motion.div
          animate={{
            y: [20, -20, 20],
            x: [10, -10, 10],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/3 right-1/3 w-6 h-6 bg-amber-300/15 rounded-full blur-sm"
        />
      </div>

      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{
              background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(59, 130, 246, 0.1))',
              border: '1px solid rgba(251, 191, 36, 0.3)'
            }}
          >
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="font-mono text-xs text-amber-700 uppercase tracking-wider">
              Award-Winning Technology
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-navy-900 mb-6"
          >
            Technology{' '}
            <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-electric-500 bg-clip-text text-transparent">
              Recognition
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-navy-600"
          >
            Our solutions are powered by Emmy® Award-winning AWS technologies,
            delivering unparalleled video quality and processing capabilities.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Block 1: Double Emmy Award (Large - spans 2 cols on lg) */}
          <GradientBorderCard className="lg:col-span-2 lg:row-span-2" delay={0.1}>
            <div className="h-full flex flex-col">
              {/* Emmy Badge */}
              <div className="flex items-start justify-between mb-6">
                <div className="relative">
                  <motion.div
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(251, 191, 36, 0.3)',
                        '0 0 40px rgba(251, 191, 36, 0.5)',
                        '0 0 20px rgba(251, 191, 36, 0.3)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center"
                  >
                    <Award className="w-10 h-10 text-white" />
                  </motion.div>
                  {/* Glow ring */}
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-amber-400/20 to-transparent blur-xl -z-10" />
                </div>

                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">
                    2× EMMY®
                  </span>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">
                Double Emmy® Award
                <br />
                <span className="text-gradient">Winning Core</span>
              </h3>

              <p className="text-sm font-mono text-electric-600 mb-4">
                Powered by AWS Media Intelligence
              </p>

              <p className="text-navy-600 leading-relaxed mb-6 flex-grow">
                Recognized by the National Academy of Television Arts and Sciences for
                breakthrough innovations in video compression technology. Optimizing
                video quality with massive processing elasticity.
              </p>

              {/* Award categories */}
              <div className="grid sm:grid-cols-2 gap-4 mt-auto">
                <div className="p-4 rounded-xl bg-gradient-to-br from-amber-50 to-white border border-amber-200/50">
                  <div className="text-xs font-mono text-amber-600 mb-1">Award Category 1</div>
                  <div className="text-sm font-semibold text-navy-800">
                    Massive Processing Optimized Compression
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-electric-50 to-white border border-electric-200/50">
                  <div className="text-xs font-mono text-electric-600 mb-1">Award Category 2</div>
                  <div className="text-sm font-semibold text-navy-800">
                    Content-Aware Encoding (QVBR)
                  </div>
                </div>
              </div>
            </div>
          </GradientBorderCard>

          {/* Block 2: 25x Faster Encoding */}
          <GradientBorderCard delay={0.2}>
            <div className="flex flex-col h-full">
              {/* Icon & Tag */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="px-2 py-1 rounded-md bg-electric-100 text-electric-700 text-[10px] font-mono uppercase">
                  Accelerated
                </span>
              </div>

              {/* Big number */}
              <div className="mb-2">
                <span className="text-5xl md:text-6xl font-bold font-mono bg-gradient-to-r from-electric-600 to-cyan-500 bg-clip-text text-transparent">
                  25×
                </span>
              </div>

              <h3 className="text-xl font-bold text-navy-900 mb-2">
                Faster Encoding
              </h3>

              <p className="text-sm text-navy-600 mb-4 flex-grow">
                Cloud-native parallelization allows scaling up resources instantly for
                file-based video encoding jobs.
              </p>

              {/* Animated progress bar */}
              <AnimatedProgress />
            </div>
          </GradientBorderCard>

          {/* Block 3: Smart AI Compression */}
          <GradientBorderCard delay={0.3}>
            <div className="flex flex-col h-full">
              {/* Icon */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <ScanEye className="w-6 h-6 text-white" />
                </div>
                <span className="px-2 py-1 rounded-md bg-purple-100 text-purple-700 text-[10px] font-mono uppercase">
                  AI-Powered
                </span>
              </div>

              <h3 className="text-xl font-bold text-navy-900 mb-2">
                Smart AI Compression
              </h3>

              <p className="text-xs font-mono text-purple-600 mb-3">
                QVBR Technology
              </p>

              <p className="text-sm text-navy-600 mb-6 flex-grow">
                Intelligent content-aware encoding that allocates bits where the
                human eye sees them. More bits for fast action, fewer for static scenes.
              </p>

              {/* Visual representation */}
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-xl bg-navy-50">
                  <div className="text-lg font-bold text-navy-800">High</div>
                  <div className="text-[10px] font-mono text-navy-500">Action Scenes</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-navy-50">
                  <div className="text-lg font-bold text-navy-800">Low</div>
                  <div className="text-[10px] font-mono text-navy-500">Static Content</div>
                </div>
              </div>
            </div>
          </GradientBorderCard>

          {/* Block 4: Trusted Brands (Wide - spans full width) */}
          <GradientBorderCard className="md:col-span-2 lg:col-span-3" delay={0.4}>
            <div className="text-center">
              <h3 className="text-lg font-bold text-navy-900 mb-2">
                Trusted by Industry Leaders
              </h3>
              <p className="text-sm text-navy-500 mb-8">
                Media giants leveraging Emmy® Award-winning AWS Elemental technology
              </p>

              {/* Brand logos */}
              <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                {trustedBrands.map((brand, index) => (
                  <motion.div
                    key={brand.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="group cursor-default"
                  >
                    <span className="text-2xl md:text-3xl font-bold text-navy-200 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-electric-500 group-hover:to-amber-500 group-hover:bg-clip-text transition-all duration-300">
                      {brand.logo}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </GradientBorderCard>
        </div>
      </div>
    </section>
  )
}
