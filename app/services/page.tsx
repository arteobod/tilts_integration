'use client'

import PageLayout from '@/components/PageLayout'
import ServicesGrid from '@/components/ServicesGrid'
import AwardsSection from '@/components/AwardsSection'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function ServicesPage() {
  return (
    <PageLayout
      title="Our Services"
      subtitle="Comprehensive broadcast and telecommunications solutions tailored to your needs"
      badge="What We Do"
    >
      {/* Services Grid */}
      <ServicesGrid />

      {/* Awards Section */}
      <AwardsSection />

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-navy-600 mb-8 max-w-xl mx-auto">
              Our team of experts is ready to design and implement a solution
              tailored to your specific requirements.
            </p>
            <Link
              href="/inquiry"
              className="glow-button inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold rounded-xl"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  )
}
