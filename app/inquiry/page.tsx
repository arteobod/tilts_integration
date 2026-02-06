'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function InquiryPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    const mailtoLink = `mailto:info@tiltsintegration.lv?subject=Service Inquiry from ${formData.name}&body=Name: ${formData.name}%0D%0APhone: ${formData.phone}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`
    window.location.href = mailtoLink
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <main className="min-h-screen bg-off-white">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-navy-700 uppercase tracking-wider mb-2">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-navy-200 focus:border-electric-500 focus:ring-0 text-navy-900 placeholder-navy-400 transition-colors"
                  placeholder=""
                />
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-sm font-medium text-navy-700 uppercase tracking-wider mb-2">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-navy-200 focus:border-electric-500 focus:ring-0 text-navy-900 placeholder-navy-400 transition-colors"
                  placeholder=""
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-navy-700 uppercase tracking-wider mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-navy-200 focus:border-electric-500 focus:ring-0 text-navy-900 placeholder-navy-400 transition-colors"
                  placeholder=""
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-medium text-navy-700 uppercase tracking-wider mb-2">
                  Write your message here... <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-navy-200 focus:border-electric-500 focus:ring-0 text-navy-900 placeholder-navy-400 transition-colors resize-none"
                  placeholder=""
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="px-8 py-3 border-2 border-navy-900 text-navy-900 font-medium uppercase tracking-wider hover:bg-navy-900 hover:text-white transition-colors"
                >
                  Submit
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
