'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'

export default function CallToAction() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-electric-50/50 to-transparent" />

      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="glass-card rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left Side - CTA Content */}
            <div className="p-8 md:p-12 lg:p-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-electric-500/10 rounded-full mb-6"
              >
                <span className="font-mono text-xs text-electric-600 uppercase tracking-wider">
                  Get Started
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold text-navy-900 mb-6"
              >
                Ready to
                <br />
                <span className="text-gradient">Transform?</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-navy-600 mb-8 leading-relaxed"
              >
                Let&apos;s discuss how our broadcast and telecommunications expertise
                can elevate your operations. Our team is ready to design a solution
                tailored to your needs.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a
                  href="mailto:info@tiltsintegration.lv"
                  className="glow-button group relative px-8 py-4 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold rounded-xl overflow-hidden text-center"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Contact Us
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>

                <a
                  href="tel:+37167601601"
                  className="px-8 py-4 border-2 border-navy-200 text-navy-700 font-semibold rounded-xl hover:border-electric-500 hover:text-electric-600 transition-colors text-center"
                >
                  Schedule a Call
                </a>
              </motion.div>
            </div>

            {/* Right Side - Contact Info */}
            <div className="relative p-8 md:p-12 lg:p-16 bg-gradient-to-br from-navy-900 to-navy-950">
              {/* Decorative elements */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-electric-500 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500 rounded-full blur-3xl" />
              </div>

              {/* Grid pattern */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px'
                }}
              />

              <div className="relative z-10 h-full flex flex-col justify-center space-y-8">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-electric-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Address</h4>
                    <p className="text-white/60 font-mono text-sm">
                      Lāčplēša iela 87I
                      <br />
                      Rīga, LV-1011, Latvia
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-electric-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email</h4>
                    <a
                      href="mailto:info@tiltsintegration.lv"
                      className="text-white/60 font-mono text-sm hover:text-electric-400 transition-colors"
                    >
                      info@tiltsintegration.lv
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-electric-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone</h4>
                    <a
                      href="tel:+37167601601"
                      className="text-white/60 font-mono text-sm hover:text-electric-400 transition-colors"
                    >
                      +371 6760 1601
                    </a>
                  </div>
                </motion.div>

                {/* Company registration */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="pt-8 border-t border-white/10"
                >
                  <p className="text-white/40 font-mono text-xs">
                    SIA TILTS INTEGRATION
                    <br />
                    Reg. No. 40003534395
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
