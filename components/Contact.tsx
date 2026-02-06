'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Mail, Phone, Clock, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="relative py-12 overflow-hidden">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1 space-y-6"
          >
            {/* Address Card */}
            <div className="glass-card rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 mb-1">Address</h4>
                  <p className="text-navy-600 text-sm leading-relaxed">
                    TILTS INTEGRATION LTD.<br />
                    87i Lacplesa Str.<br />
                    Riga, Latvia, LV-1011
                  </p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="glass-card rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 mb-1">Email</h4>
                  <a
                    href="mailto:info@tiltsintegration.lv"
                    className="text-electric-600 hover:text-electric-700 transition-colors text-sm font-mono"
                  >
                    info@tiltsintegration.lv
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="glass-card rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 mb-1">Phone</h4>
                  <div className="space-y-1">
                    <a
                      href="tel:+37167283128"
                      className="block text-electric-600 hover:text-electric-700 transition-colors text-sm font-mono"
                    >
                      +371 6728 3128
                    </a>
                    <a
                      href="tel:+37167283180"
                      className="block text-electric-600 hover:text-electric-700 transition-colors text-sm font-mono"
                    >
                      +371 6728 3180
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="glass-card rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-navy-900 mb-1">Business Hours</h4>
                  <p className="text-navy-600 text-sm">
                    Mon - Fri: 9:00 - 18:00<br />
                    Sat - Sun: Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Company Info */}
            <div className="p-4 rounded-xl bg-navy-100/50">
              <p className="text-xs font-mono text-navy-500">
                TILTS INTEGRATION LTD.<br />
                Reg. No. 40003534395
              </p>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="glass-card rounded-3xl overflow-hidden h-full min-h-[400px] lg:min-h-[500px]">
              {/* Google Map Embed */}
              <div className="relative w-full h-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2175.8686474426847!2d24.12799!3d56.95139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46eecfd7d6c1b8c1%3A0x1c5b5b5b5b5b5b5b!2sL%C4%81%C4%8Dpl%C4%93%C5%A1a%20iela%2087I%2C%20Centra%20rajons%2C%20R%C4%ABga%2C%20LV-1011!5e0!3m2!1sen!2slv!4v1600000000000!5m2!1sen!2slv"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="TILTS Integration Location"
                  className="absolute inset-0"
                />

                {/* Map Overlay with Address */}
                <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-72">
                  <div className="glass p-4 rounded-xl shadow-lg">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-electric-500 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h5 className="font-bold text-navy-900 text-sm">TILTS Integration LTD.</h5>
                        <p className="text-xs text-navy-600 mt-1">
                          87i Lacplesa Str., Riga
                        </p>
                        <a
                          href="https://www.google.com/maps/dir//L%C4%81%C4%8Dpl%C4%93%C5%A1a+iela+87I,+Centra+rajons,+R%C4%ABga,+LV-1011"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-electric-600 hover:text-electric-700"
                        >
                          Get Directions
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="glass-card rounded-3xl p-8 md:p-12 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-navy-900 mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-navy-600 mb-8">
              Contact us today and let&apos;s discuss how we can help you achieve your broadcast goals.
            </p>
            <Link
              href="/inquiry"
              className="glow-button inline-block px-8 py-4 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold rounded-xl"
            >
              Email Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
