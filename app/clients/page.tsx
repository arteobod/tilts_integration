'use client'

import PageLayout from '@/components/PageLayout'
import Clients from '@/components/Clients'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'

const whyChooseUs = [
  'Over 25 years of industry experience',
  'Partnerships with 36+ leading manufacturers',
  'Full project lifecycle support',
  'Local presence in the Baltic region',
  'Certified technical specialists',
  'Comprehensive warranty and maintenance',
]

export default function ClientsPage() {
  return (
    <PageLayout
      title="Our Clients"
      subtitle="Leading television and telecommunication companies trust our solutions"
      badge="Success Stories"
    >
      {/* Clients Grid */}
      <Clients />

      {/* Why Choose Us */}
      <section className="py-24 bg-gradient-to-b from-electric-50/30 to-transparent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Why Clients <span className="text-gradient">Choose Us</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 glass-card rounded-xl p-4"
              >
                <CheckCircle className="w-5 h-5 text-electric-500 flex-shrink-0" />
                <span className="text-navy-700">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Industries We <span className="text-gradient">Serve</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              'Television & Telecommunication Companies',
              'TV & Radio Broadcasting Centers',
              'Cable TV Operators',
              'Production & Post-Production Companies',
              'Computer Graphics & Animation Studios',
            ].map((industry, index) => (
              <motion.div
                key={industry}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass-card rounded-xl p-4 text-center hover:shadow-lg transition-shadow"
              >
                <span className="text-sm font-medium text-navy-700">{industry}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Join Our Client Portfolio
            </h2>
            <p className="text-navy-600 mb-8 max-w-xl mx-auto">
              Ready to elevate your broadcast capabilities? Let&apos;s discuss how we can help.
            </p>
            <Link
              href="/inquiry"
              className="glow-button inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold rounded-xl"
            >
              Start a Project
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  )
}
