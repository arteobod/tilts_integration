'use client'

import { motion } from 'framer-motion'
import AnimatedBackground from './AnimatedBackground'
import Navbar from './Navbar'
import Footer from './Footer'

interface PageLayoutProps {
  children: React.ReactNode
  title: string
  subtitle?: string
  badge?: string
}

export default function PageLayout({
  children,
  title,
  subtitle,
  badge
}: PageLayoutProps) {
  return (
    <main className="relative min-h-screen bg-[#F8FAFC]">
      <AnimatedBackground />
      <Navbar />

      {/* Page Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {badge && (
              <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6">
                <span className="font-mono text-xs text-electric-600 uppercase tracking-wider">
                  {badge}
                </span>
              </div>
            )}

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 mb-4">
              {title}
            </h1>

            {subtitle && (
              <p className="max-w-2xl mx-auto text-lg text-navy-600">
                {subtitle}
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Page Content */}
      <div className="relative">
        {children}
      </div>

      <Footer />
    </main>
  )
}
