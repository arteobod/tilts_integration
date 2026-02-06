'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const clients = [
  { id: 1, name: 'TV3 Viasat', shortName: 'TV3', logo: '/visat_3.png' },
  { id: 2, name: '3+ Viasat', shortName: '3+', logo: '/viasat 3+.png' },
  { id: 3, name: 'TV6 Viasat', shortName: 'TV6', logo: '/viasat_6.png' },
  { id: 4, name: 'Viasat Sport Baltic', shortName: 'VIASAT SPORT', logo: '/viasat_sportbaltic.png' },
  { id: 5, name: 'Balticom', shortName: 'BALTICOM', logo: '/balticom_logo.png' },
  { id: 6, name: 'Baltkom', shortName: 'BALTKOM', logo: '/Baltkom.jpg' },
  { id: 7, name: 'Boom TV', shortName: 'BOOM', logo: '/boom_tv.jpg' },
  { id: 8, name: 'Dautkom', shortName: 'DAUTKOM', logo: '/dautkom.jpg' },
  { id: 9, name: 'LETA', shortName: 'LETA', logo: '/leta.jpg' },
  { id: 10, name: 'LNK TV', shortName: 'LNK', logo: '/LNK TV.jpg' },
  { id: 11, name: 'LNT', shortName: 'LNT', logo: '/LNT.jpg' },
  { id: 12, name: 'LRT', shortName: 'LRT', logo: '/LRT.jpg' },
  { id: 13, name: 'LTV', shortName: 'LTV', logo: '/LTV.jpg' },
  { id: 14, name: 'LTV7', shortName: 'LTV7', logo: '/LTV7.jpg' },
  { id: 15, name: 'MITS', shortName: 'MITS', logo: '/MITS.jpg' },
  { id: 16, name: 'MTG', shortName: 'MTG', logo: '/MTG.jpg' },
  { id: 17, name: 'MTV', shortName: 'MTV', logo: '/MTV.jpg' },
  { id: 18, name: 'New Generation', shortName: 'NEW GENERATION', logo: '/NEWGENERATION.jpg' },
  { id: 19, name: 'Priekavests', shortName: 'PRIEKAVĒSTS', logo: '/PRIEKA.jpg' },
  { id: 20, name: 'Sportacentrs', shortName: 'SPORT', logo: '/SPORT1.jpg' },
  { id: 21, name: 'Starman', shortName: 'STARMAN', logo: '/starman.jpg' },
  { id: 22, name: 'STV', shortName: 'STV', logo: '/STV.jpg' },
  { id: 23, name: 'Vides Filmu Studija', shortName: 'VIDES FILMU', logo: '/vides filmu studija.jpg' },
  { id: 24, name: 'Video Centrs', shortName: 'VIDEO CENTRS', logo: '/VIDEO CENT.jpg' },
  { id: 25, name: 'Vidikom', shortName: 'VIDIKOM', logo: '/vidikom.jpg' },
  { id: 26, name: 'Vilks Productions', shortName: 'VILKS', logo: '/VILKS PRODUCTION.jpg' },
  { id: 27, name: 'Lattelecom', shortName: 'LATTELECOM', logo: '/LATTELECOM.png' },
]

export default function Clients() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="clients" className="relative py-24 overflow-hidden bg-gradient-to-b from-transparent via-navy-50/30 to-transparent">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6"
          >
            <span className="font-mono text-xs text-electric-600 uppercase tracking-wider">
              Our Clients
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-navy-900 mb-6"
          >
            Trusted by <span className="text-gradient">Industry Leaders</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-navy-600"
          >
            Leading television and telecommunication companies, TV and Radio broadcasting centers,
            Cable TV operators, production and post-production companies trust our solutions.
          </motion.p>
        </div>

        {/* Clients Logo Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="glass-card rounded-3xl p-8 md:p-12 relative z-10"
        >
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 md:gap-6">
            {clients.map((client, index) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.03 }}
                className="group relative"
              >
                <div className="aspect-[3/2] flex items-center justify-center p-4 rounded-xl bg-white/50 hover:bg-white border border-transparent hover:border-electric-200 hover:shadow-lg hover:shadow-electric-500/10 transition-all duration-300 cursor-default relative z-10">
                  {client.logo ? (
                    <Image
                      src={client.logo}
                      alt={client.name}
                      width={80}
                      height={50}
                      loading="lazy"
                      sizes="(max-width: 640px) 33vw, (max-width: 768px) 25vw, (max-width: 1024px) 20vw, 16vw"
                      className="object-contain max-h-12 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  ) : (
                    <span className="text-xs sm:text-sm font-bold text-navy-400 group-hover:text-electric-600 transition-colors duration-300 text-center leading-tight">
                      {client.shortName}
                    </span>
                  )}
                </div>

                {/* Tooltip */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-navy-900 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none z-10">
                  {client.name}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-navy-900" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats below clients */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-8 md:gap-16"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-navy-900">27+</div>
            <div className="text-sm text-navy-600 font-mono">Active Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-navy-900">100+</div>
            <div className="text-sm text-navy-600 font-mono">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-navy-900">3</div>
            <div className="text-sm text-navy-600 font-mono">Baltic Countries</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
