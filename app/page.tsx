'use client'

import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import StatsBar from '@/components/StatsBar'
import ServicesGrid from '@/components/ServicesGrid'
import AwardsSection from '@/components/AwardsSection'
import { LogoLarge } from '@/components/Logo'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Users, Handshake, Building } from 'lucide-react'

// Lazy load AnimatedBackground for better initial load performance
const AnimatedBackground = dynamic(() => import('@/components/AnimatedBackground'), {
  ssr: false,
  loading: () => null
})

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#F8FAFC]">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Stats Bar */}
      <StatsBar />

      {/* Services Preview */}
      <ServicesGrid />

      {/* Awards */}
      <AwardsSection />

      {/* Quick Links Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Explore <span className="text-gradient">More</span>
            </h2>
            <p className="text-navy-600 max-w-2xl mx-auto">
              Learn more about our company, partners, and clients
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Building,
                title: 'About Us',
                description: 'Learn about our 25+ years of experience in broadcast technology',
                href: '/company',
                gradient: 'from-electric-500 to-blue-600',
              },
              {
                icon: Handshake,
                title: 'Our Partners',
                description: 'Discover our network of 36+ global technology partners',
                href: '/partners',
                gradient: 'from-cyan-500 to-teal-600',
              },
              {
                icon: Users,
                title: 'Our Clients',
                description: 'See who trusts us with their broadcast infrastructure',
                href: '/clients',
                gradient: 'from-purple-500 to-indigo-600',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={item.href} className="block group">
                  <div className="glass-card rounded-3xl p-8 h-full hover:shadow-xl hover:shadow-electric-500/10 transition-all duration-300 hover:-translate-y-1">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-electric-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-navy-600 mb-6">{item.description}</p>
                    <span className="inline-flex items-center gap-2 text-electric-600 font-semibold">
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-electric-50/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-16 text-center overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-electric-500/10 to-transparent rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-tr-full" />

            <div className="relative z-10">
              <div className="flex justify-center mb-8">
                <LogoLarge />
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Ready to Transform Your Broadcast?
              </h2>
              <p className="text-navy-600 mb-8 max-w-xl mx-auto">
                Contact us today and let our experts help you design the perfect
                solution for your broadcast and telecommunications needs.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/inquiry"
                  className="glow-button inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold rounded-xl"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-navy-200 text-navy-700 font-semibold rounded-xl hover:border-electric-500 hover:text-electric-600 transition-colors"
                >
                  View Services
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
