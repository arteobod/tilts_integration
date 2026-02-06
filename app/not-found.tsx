'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Home, Search } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function NotFound() {
  return (
    <main className="relative min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* 404 Number */}
            <div className="mb-8">
              <h1 className="text-9xl md:text-[12rem] font-bold text-gradient leading-none">
                404
              </h1>
            </div>

            {/* Error Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Page Not Found
              </h2>
              <p className="text-lg text-navy-600 mb-8">
                The page you&apos;re looking for doesn&apos;t exist or has been moved.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                href="/"
                className="glow-button group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold rounded-xl"
              >
                <Home className="w-5 h-5" />
                Back to Home
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center gap-2 px-8 py-4 border-2 border-navy-200 text-navy-700 font-semibold rounded-xl hover:border-electric-500 hover:text-electric-600 transition-colors"
              >
                <Search className="w-5 h-5" />
                Browse Services
              </Link>
            </motion.div>

            {/* Helpful Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-12 pt-8 border-t border-navy-200"
            >
              <p className="text-sm text-navy-500 mb-4">
                You might be looking for:
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  { name: 'About Us', href: '/company' },
                  { name: 'Partners', href: '/partners' },
                  { name: 'Clients', href: '/clients' },
                  { name: 'Contact', href: '/contact' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-electric-600 hover:text-electric-700 font-medium transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
