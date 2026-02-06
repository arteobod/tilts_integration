'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ExternalLink } from 'lucide-react'
import Image from 'next/image'

interface Partner {
  id: number
  name: string
  description: string
  website: string
  logo: string | null
}

const partners: Partner[] = [
  {
    id: 1,
    name: 'AETA Audio Systems',
    description: 'As a specialist in audio transmission, AETA Audio Systems designs and manufactures professional devices recognized and used all over the world.',
    website: 'http://www.aeta-audio.com',
    logo: '/111AETA.jpg'
  },
  {
    id: 2,
    name: 'FieldCast',
    description: 'FieldCast is manufacturer of fiber optic systems for use in live events registration, suitable for broadcasting studios, ob vans in the field, or emerging new casting facilities.',
    website: 'https://fieldcast.eu/',
    logo: '/Fieldcast.png'
  },
  {
    id: 3,
    name: 'Adobe',
    description: 'Software for Digital Imaging, Video and Audio Editing, Print and WEB publishing.',
    website: 'http://www.adobe.com',
    logo: '/Adobe.png'
  },
  {
    id: 4,
    name: 'IndiPro Tools',
    description: 'IndiPro Tools is a manufacturer of Premium Power & Audio Solutions for DSLR and Pro Video.',
    website: 'http://indiproco.com/',
    logo: '/INDIPRO.png'
  },
  {
    id: 5,
    name: 'AJA Video Systems',
    description: 'AJA Video is a leading manufacturer of high-quality and cost-effective digital video interface, conversion and Desktop solutions supporting the professional broadcast and post-production markets.',
    website: 'http://www.aja.com',
    logo: '/AJA.jpg'
  },
  {
    id: 6,
    name: 'Blackmagic Design',
    description: 'Blackmagic Design manufactures the world\'s highest quality video cards and converters for the postproduction and television broadcast industries.',
    website: 'http://www.blackmagicdesign.com',
    logo: '/BlackMagic.jpg'
  },
  {
    id: 7,
    name: 'BWS',
    description: 'BWS provides professional broadcast and media solutions for the industry.',
    website: 'http://www.bws.com',
    logo: '/BWS.jpg'
  },
  {
    id: 8,
    name: 'Canon',
    description: 'Canon Broadcast & Communications (BCTV) and Professional division. Extensive line of BCTV, Cinema lens and Video Cameras products.',
    website: 'http://www.canon.com',
    logo: '/Canon.jpg'
  },
  {
    id: 9,
    name: 'ChyronHego',
    description: 'ChyronHego is a global leader in broadcast graphics creation, playout, and real-time data visualization offering a wide variety of products and services for live television, news, sports, corporate and government video production.',
    website: 'http://chyronhego.com',
    logo: '/CHYRONHEGO.jpg'
  },
  {
    id: 10,
    name: 'Cinegy',
    description: 'Cinegy focuses on the research and development of media and television software and technologies. Cinegy Workflow is the software platform which combines digital asset management, video ingest and software based encoding, broadcast automation and playout.',
    website: 'http://www.cinegy.com',
    logo: '/Cineggy.png'
  },
  {
    id: 11,
    name: 'Clear-Com',
    description: 'Clear-Com, an HME company, is a trusted global provider of professional real-time communications solutions and services since 1968. We innovate market proven technologies that link people together through wired and wireless systems.',
    website: 'http://www.clearcom.com',
    logo: '/Clear-Com.jpg'
  },
  {
    id: 12,
    name: 'Nagra (Kudelski Group)',
    description: 'The Kudelski Group is a global leader in digital security and convergent media solutions for the delivery of digital and interactive content. Its technologies are used in a wide range of services and applications requiring access control and rights management.',
    website: 'http://www.nagra.com',
    logo: '/NAGRA.jpg'
  },
  {
    id: 13,
    name: 'Dalet',
    description: 'Dalet software-based solutions enable media organizations to create, manage and distribute content faster and more efficiently, fully maximizing the value of assets.',
    website: 'http://www.dalet.com',
    logo: '/Dalet.jpg'
  },
  {
    id: 14,
    name: 'Datavideo',
    description: 'Datavideo Technologies Co., Ltd specialize in the development, production & distribution of cutting edge products to the Broadcast, AV, Digital Signage, Education, Medical and Security Industries.',
    website: 'http://www.datavideo.com/',
    logo: '/datavideo.jpg'
  },
  {
    id: 15,
    name: 'Decimator Design',
    description: 'Decimator Design is an Australian based company that is dedicated to the design and manufacture of advanced video broadcast solutions.',
    website: 'http://www.decimator.com',
    logo: '/DECIMATOR.jpg'
  },
  {
    id: 16,
    name: 'PlayBox Technology',
    description: 'Development professional, cost-effective, reliable and open TV automation solutions, as well as delivery of system integration and technical support to broadcasters and content management providers around the world.',
    website: 'http://www.playbox.tv',
    logo: '/Playbox.jpg'
  },
  {
    id: 17,
    name: 'Dell EMC',
    description: 'EMC is a global leader in enabling businesses and service providers to transform their operations and deliver information technology as a service (ITaaS). Through innovative products and services, EMC accelerates the journey to cloud computing.',
    website: 'http://www.emc.com',
    logo: '/EMC2.jpg'
  },
  {
    id: 18,
    name: 'Harmonic',
    description: 'Harmonic provides the supply chain infrastructure — from production through delivery — that enables content producers and service providers to engage and prosper in today\'s multiscreen video economy.',
    website: 'http://www.harmonicinc.com',
    logo: '/harmonic.jpg'
  },
  {
    id: 19,
    name: 'Imagine Communications',
    description: 'Imagine Communications empowers the media and entertainment industry through transformative innovation. Broadcasters, networks, video service providers and enterprises around the world rely on our optimized, future-proof, multiscreen video and ad management solutions.',
    website: 'http://www.imaginecommunications.com',
    logo: '/Imagine.jpg'
  },
  {
    id: 20,
    name: 'Jünger Audio',
    description: 'Jünger Audio was founded in Berlin in 1990 and specialises in the design and manufacture of high-quality digital audio dynamics processors. The name became synonymous with the "Dynamic Transponder" which was sold extensively to recording studios, television and radio broadcasters.',
    website: 'http://www.junger-audio.com',
    logo: '/junger.jpg'
  },
  {
    id: 21,
    name: 'Kramer Electronics',
    description: 'Kramer Electronics — worldwide supplier of audio, video and computer graphics signal distribution, switching and processing equipment.',
    website: 'http://www.kramerelectronics.com',
    logo: '/kramer.jpg'
  },
  {
    id: 22,
    name: 'Matrox Video',
    description: 'Matrox Video Products Group is a technology and market leader in the field of HD and SD digital video hardware and software for accelerated H.264 encoding, realtime editing, audio/video input/output, streaming, A/V signal conversion, capture/playout servers.',
    website: 'http://www.matrox.com/video',
    logo: '/matrox.jpg'
  },
  {
    id: 23,
    name: 'METUS',
    description: 'Metus Technology develops professional Ingest and Archiving solutions. By keeping the focus narrow and working with brilliant employees, the company is manufacturing state of the art products for the market.',
    website: 'http://www.metus.com',
    logo: '/metus.jpg'
  },
  {
    id: 24,
    name: 'NewTek',
    description: 'NewTek is a leading provider of full-featured video editing, live production, presentation and visual effects tools including TriCaster™, 3Play™ and LightWave 3D®.',
    website: 'http://www.newtek.com',
    logo: '/NewTek.jpg'
  },
  {
    id: 25,
    name: 'NORWIA',
    description: 'Norwia is a global design and manufacturing company of innovative media products used mainly by broadcasters and telecommunications providers around the world. The business idea is to develop and manufacture high quality, flexible multifunctional products.',
    website: 'http://www.norwia.no',
    logo: '/norwia.jpg'
  },
  {
    id: 26,
    name: 'Panasonic',
    description: 'Panasonic Broadcast & Television Systems is a leading supplier of broadcast and professional video products and systems.',
    website: 'http://business.panasonic.co.uk/professional-camera/',
    logo: '/Panasonic.jpg'
  },
  {
    id: 27,
    name: 'PROMAX',
    description: 'PROMAX is a leading company in providing test and measurement solutions. The products include a wide range of telecommunications test instruments to provide testing solutions for cable, satellite and digital terrestrial television.',
    website: 'http://www.promaxelectronics.com/ing/',
    logo: '/promax.jpg'
  },
  {
    id: 28,
    name: 'QNAP',
    description: 'QNAP (Quality Network Appliance Provider) is devoted to providing comprehensive solutions in software development, hardware design and in-house manufacturing. Focusing on storage, networking and smart video innovations.',
    website: 'https://www.qnap.com/en',
    logo: '/qnap.png'
  },
  {
    id: 29,
    name: 'Ross Video',
    description: 'Ross Video designs, markets, manufactures, and supports a wide range of innovative products for use in broadcast, distribution, live event and production applications. Ross products are found in over 100 countries.',
    website: 'http://www.rossvideo.com',
    logo: '/ross.jpg'
  },
  {
    id: 30,
    name: 'Saurabhi Media',
    description: 'Saurabhi Media is a global leader in enterprise storage solutions, tailored to meet the demands of the dynamic media and entertainment industries. Specializing in archival solutions leveraging ALTO DISK Storage, Cloud, AWS-compliant Object Storage, and LTO technologies.',
    website: 'https://saurabhimedia.com/',
    logo: '/saurabhi.jpg'
  },
  {
    id: 31,
    name: 'Schneider Optics',
    description: 'Schneider has been producing the highest quality optics on the market for over 90 years, offering solutions for large-format photography, photo enlarging, motion picture projection, optical filtration, and industrial applications.',
    website: 'http://www.schneideroptics.com',
    logo: '/schneider.jpg'
  },
  {
    id: 32,
    name: 'Sienna',
    description: 'The Sienna ND Infrastructure family has a proven track record for delivering cutting edge technologies to the world\'s leading broadcasters in highly demanding environments, serving the Post Production, Film, Music, TV and Broadcast industries since 1992.',
    website: 'http://www.sienna-tv.com/newsite/index.html',
    logo: '/sienna.jpg'
  },
  {
    id: 33,
    name: 'Sony',
    description: 'Sony manufactures audio, video, communications and information technology products for the global consumer and B2B markets.',
    website: 'http://www.sonylatvija.com/pro/products/broadcast',
    logo: '/sony.jpg'
  },
  {
    id: 34,
    name: 'Teradek',
    description: 'Teradek is an innovator of wireless video devices and platforms that facilitate creative acquisition and live event broadcasting in full HD. Teradek H.264 encoders, bonding devices, and latency-free transmission systems are used throughout many industries.',
    website: 'http://www.teradek.com',
    logo: '/teradek.jpg'
  },
  {
    id: 35,
    name: 'Verimatrix',
    description: 'Verimatrix specializes in securing and enhancing revenue for multi-network, multi-screen digital TV services around the globe. The award-winning Verimatrix Video Content Authority System (VCAS™) and ViewRight® solutions offer innovative approaches for operators.',
    website: 'http://www.verimatrix.com',
    logo: '/verimatrix.jpg'
  },
  {
    id: 36,
    name: 'Vitec Group',
    description: 'For over 100 years through every innovation in photography, film and digital image-making. Vitec businesses include Anton/Bauer, AutoCue, Autoscript, Litepanels, OConnor, Paralinx, Sachtler, and Vinten.',
    website: 'http://www.vitecgroup.com',
    logo: '/veitecgroup.jpg'
  }
]

const ITEMS_PER_PAGE = 8

export default function Partners() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const [currentPage, setCurrentPage] = useState(0)
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const totalPages = Math.ceil(partners.length / ITEMS_PER_PAGE)

  const nextPage = useCallback(() => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }, [totalPages])

  const prevPage = useCallback(() => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }, [totalPages])

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying || selectedPartner) return

    const interval = setInterval(() => {
      nextPage()
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, selectedPartner, nextPage])

  const currentPartners = partners.slice(
    currentPage * ITEMS_PER_PAGE,
    (currentPage + 1) * ITEMS_PER_PAGE
  )

  return (
    <section id="partners" className="relative py-24">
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
              Trusted By Industry Leaders
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-navy-900 mb-6"
          >
            Global <span className="text-gradient">Partners</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-navy-600"
          >
            We collaborate with {partners.length}+ world-leading manufacturers to deliver
            cutting-edge broadcast solutions.
          </motion.p>
        </div>

        {/* Partners Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Navigation Buttons */}
          <button
            onClick={prevPage}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-navy-600 hover:text-electric-500 hover:scale-110 transition-all shadow-lg border border-gray-200"
            aria-label="Previous partners"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextPage}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-navy-600 hover:text-electric-500 hover:scale-110 transition-all shadow-lg border border-gray-200"
            aria-label="Next partners"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Partners Grid */}
          <div className="glass-card rounded-3xl p-8 md:p-12 overflow-hidden relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6"
              >
                {currentPartners.map((partner, index) => (
                  <motion.button
                    key={partner.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    onClick={() => setSelectedPartner(partner)}
                    className="group relative p-6 rounded-2xl bg-white/50 hover:bg-white border border-transparent hover:border-electric-200 hover:shadow-xl hover:shadow-electric-500/10 transition-all duration-300 text-center"
                  >
                    {/* Partner Logo/Name */}
                    <div className="h-16 flex items-center justify-center mb-3">
                      {partner.logo ? (
                        <Image
                          src={partner.logo}
                          alt={partner.name}
                          width={120}
                          height={60}
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-contain max-h-14 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                        />
                      ) : (
                        <span className="text-lg md:text-xl font-bold text-navy-400 group-hover:text-electric-600 transition-colors duration-300 tracking-wide">
                          {partner.name.toUpperCase()}
                        </span>
                      )}
                    </div>

                    {/* Hover indicator */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-xs font-mono text-electric-500">Click for details</span>
                    </div>

                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-electric-500/0 to-cyan-500/0 group-hover:from-electric-500/5 group-hover:to-cyan-500/5 transition-all duration-300" />
                  </motion.button>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentPage
                    ? 'w-8 bg-electric-500'
                    : 'w-2 bg-navy-200 hover:bg-navy-300'
                }`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>

          {/* Page Counter */}
          <div className="text-center mt-4">
            <span className="font-mono text-sm text-navy-400">
              {currentPage + 1} / {totalPages}
            </span>
          </div>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="mt-16 h-px bg-gradient-to-r from-transparent via-electric-500/30 to-transparent"
        />
      </div>

      {/* Partner Modal */}
      <AnimatePresence>
        {selectedPartner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm"
            onClick={() => setSelectedPartner(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg glass-card rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* Modal Header */}
              <div className="relative p-8 pb-0">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedPartner(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-navy-100 hover:bg-navy-200 flex items-center justify-center text-navy-600 hover:text-navy-900 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Partner Logo */}
                <div className="w-24 h-24 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center mb-6 p-3">
                  {selectedPartner.logo ? (
                    <Image
                      src={selectedPartner.logo}
                      alt={selectedPartner.name}
                      width={80}
                      height={80}
                      priority
                      sizes="80px"
                      className="object-contain max-h-16"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-electric-500">
                      {selectedPartner.name.charAt(0)}
                    </span>
                  )}
                </div>

                {/* Partner Name */}
                <h3 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">
                  {selectedPartner.name}
                </h3>

                {/* Partner ID Badge */}
                <span className="inline-block px-3 py-1 bg-electric-100 text-electric-700 text-xs font-mono rounded-full">
                  Partner #{selectedPartner.id.toString().padStart(2, '0')}
                </span>
              </div>

              {/* Modal Body */}
              <div className="p-8 pt-6">
                {/* Description */}
                <p className="text-navy-600 leading-relaxed mb-8">
                  {selectedPartner.description}
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={selectedPartner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-button flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold rounded-xl hover:shadow-lg transition-shadow"
                  >
                    Visit Website
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => setSelectedPartner(null)}
                    className="flex-1 px-6 py-3 border-2 border-navy-200 text-navy-700 font-semibold rounded-xl hover:border-navy-300 hover:bg-navy-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-electric-500/10 to-transparent rounded-bl-full pointer-events-none" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
