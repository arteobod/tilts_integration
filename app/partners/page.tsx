'use client'

import PageLayout from '@/components/PageLayout'
import Partners from '@/components/Partners'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Handshake } from 'lucide-react'

export default function PartnersPage() {
  return (
    <PageLayout
      title="Our Partners"
      subtitle="We collaborate with 36+ world-leading manufacturers to deliver cutting-edge broadcast solutions"
      badge="Global Network"
    >
      {/* Partners Carousel */}
      <Partners />

      {/* Partnership Benefits */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Why Partner <span className="text-gradient">With Us</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Direct Access',
                description: 'Get direct access to the latest products and technologies from global manufacturers',
              },
              {
                title: 'Local Support',
                description: 'Benefit from local technical support and training in the Baltic region',
              },
              {
                title: 'Integrated Solutions',
                description: 'Receive complete integrated solutions combining multiple vendor technologies',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl p-8"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center mb-6">
                  <Handshake className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-3">{item.title}</h3>
                <p className="text-navy-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Become a Partner
            </h2>
            <p className="text-navy-600 mb-8 max-w-xl mx-auto">
              Interested in partnering with TILTS Integration? Contact us to discuss
              distribution and partnership opportunities.
            </p>
            <Link
              href="/contact"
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
