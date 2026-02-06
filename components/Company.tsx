'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Tv,
  Database,
  Radio,
  Newspaper,
  Film,
  Video,
  Lightbulb,
  GraduationCap,
  CheckCircle2,
  Award,
  Users,
  Target
} from 'lucide-react'

const priorities = [
  { icon: Tv, text: 'Digital Television, IPTV and WEB-TV systems' },
  { icon: Database, text: 'Automation and media asset management solutions to broadcasters' },
  { icon: Radio, text: 'Broadcast, production and post-production studios' },
  { icon: Newspaper, text: 'Automated news production systems' },
  { icon: Film, text: 'Computer technologies in movies, special effects and video production industry' },
  { icon: Video, text: 'Professional video and audio equipment' },
  { icon: Lightbulb, text: 'Studio lighting equipment' },
  { icon: GraduationCap, text: 'Consulting, installation, training' },
]

const highlights = [
  { icon: Award, value: '25+', label: 'Years Experience' },
  { icon: Users, value: 'Full', label: 'Service Set' },
  { icon: Target, value: '100%', label: 'Client Focus' },
]

export default function Company() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric-50/20 to-transparent" />

      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6"
          >
            <span className="font-mono text-xs text-electric-600 uppercase tracking-wider">
              About Us
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-navy-900 mb-6"
          >
            The <span className="text-gradient">Company</span>
          </motion.h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - About Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-card rounded-3xl p-8 md:p-10">
              {/* Lead paragraph */}
              <p className="text-lg md:text-xl text-navy-800 font-medium leading-relaxed mb-6">
                Latvian Company <span className="text-electric-600 font-bold">&quot;TILTS INTEGRATION&quot;</span> is
                considered to be the leading integrator in the field of television, broadcasting and
                telecommunication business in the Baltic Market.
              </p>

              {/* Description paragraphs */}
              <div className="space-y-4 text-navy-600 leading-relaxed">
                <p>
                  &quot;TILTS INTEGRATION&quot; appears to be a company with new, progressive methods of work
                  that enable for effective use of innovation technologies of the world leading
                  manufacturing companies in order to provide for optimum accomplishment any degree
                  of complexity tasks.
                </p>

                <p>
                  Having accumulated more than <span className="font-semibold text-navy-800">25 years&apos; experience</span>,
                  experts of the Company offer their clients a full set of services – from consulting
                  in view of separate products and including complex engineering of projects,
                  installation, training and technical support.
                </p>

                <p>
                  The Company cooperates with leading foreign companies and furnishes Baltic Market
                  with a wide range of respective equipment.
                </p>
              </div>

              {/* Highlights */}
              <div className="mt-8 pt-8 border-t border-navy-200/50">
                <div className="grid grid-cols-3 gap-4">
                  {highlights.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      className="text-center"
                    >
                      <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-electric-500/10 to-cyan-500/10 flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-electric-500" />
                      </div>
                      <div className="text-2xl font-bold text-navy-900">{item.value}</div>
                      <div className="text-xs font-mono text-navy-500">{item.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Client Focus Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-electric-500 to-cyan-500 text-white"
            >
              <p className="text-lg font-medium leading-relaxed">
                &quot;High quality equipment and professionalism of our employees – is the guarantee
                of Your successful work with us! We shall help You to find a decision and to
                realize the project within the limits of Your budget.&quot;
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Priority Orientations */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="glass-card rounded-3xl p-8 md:p-10">
              <h3 className="text-2xl font-bold text-navy-900 mb-2">
                Priority Orientations
              </h3>
              <p className="text-navy-600 mb-8">
                The main directions of our Company&apos;s activity:
              </p>

              <div className="space-y-4">
                {priorities.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.08 }}
                    className="group flex items-start gap-4 p-4 rounded-xl hover:bg-white/50 transition-colors"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-navy-700 font-medium group-hover:text-navy-900 transition-colors">
                        {item.text}
                      </p>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-electric-500 flex-shrink-0 mt-0.5" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Our Clients Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-6 glass-card rounded-2xl p-6"
            >
              <h4 className="font-bold text-navy-900 mb-3">Our Clients Include:</h4>
              <ul className="grid grid-cols-2 gap-2 text-sm text-navy-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric-500" />
                  TV & Radio Broadcasting Centers
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric-500" />
                  Telecommunication Companies
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric-500" />
                  Cable TV Operators
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric-500" />
                  Production Companies
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric-500" />
                  Post-Production Studios
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric-500" />
                  Animation Studios
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
