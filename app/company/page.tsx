'use client'

import PageLayout from '@/components/PageLayout'
import Company from '@/components/Company'
import StatsBar from '@/components/StatsBar'
import { motion } from 'framer-motion'
import { MapPin, Calendar, Users, Target } from 'lucide-react'

const timeline = [
  { year: '2001', event: 'Company founded in Riga, Latvia' },
  { year: '2008', event: 'Clear-Com distribution partnership' },
  { year: '2010', event: 'Expanded to Baltic market' },
  { year: '2015', event: 'IPTV solutions launched' },
  { year: '2020', event: '200+ active clients milestone' },
  { year: '2024', event: 'Continuing innovation in broadcast tech' },
]

export default function CompanyPage() {
  return (
    <PageLayout
      title="About TILTS Integration"
      subtitle="Leading integrator in television, broadcasting and telecommunications in the Baltic Market since 2001"
      badge="Our Story"
    >
      {/* Stats */}
      <StatsBar />

      {/* Company Info */}
      <Company />

      {/* Timeline */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Our <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-navy-600 max-w-2xl mx-auto">
              Over 25 years of innovation and excellence in broadcast technology
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-electric-500 via-cyan-500 to-electric-500 hidden md:block" />

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="glass-card rounded-2xl p-6 inline-block">
                      <div className="text-2xl font-bold text-electric-600 font-mono mb-2">
                        {item.year}
                      </div>
                      <p className="text-navy-700">{item.event}</p>
                    </div>
                  </div>

                  <div className="hidden md:flex w-4 h-4 rounded-full bg-electric-500 ring-4 ring-electric-100 flex-shrink-0" />

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gradient-to-b from-electric-50/30 to-transparent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Target, title: 'Mission', text: 'Delivering cutting-edge broadcast solutions' },
              { icon: Users, title: 'Team', text: 'Expert engineers and consultants' },
              { icon: MapPin, title: 'Reach', text: 'Baltic region and beyond' },
              { icon: Calendar, title: 'Experience', text: '25+ years in the industry' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-navy-600">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
