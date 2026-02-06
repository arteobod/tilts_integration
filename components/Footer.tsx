'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Mail, X } from 'lucide-react'
import Link from 'next/link'
import Logo from './Logo'

const footerLinks = {
  solutions: [
    { name: 'System Integration', href: '/services' },
    { name: 'TV Broadcasting', href: '/services' },
    { name: 'Radio Systems', href: '/services' },
    { name: 'Data Transmission', href: '/services' },
  ],
  company: [
    { name: 'About Us', href: '/company' },
    { name: 'Partners', href: '/partners' },
    { name: 'Clients', href: '/clients' },
    { name: 'Contact', href: '/contact' },
  ],
  contact: {
    address: ['TILTS INTEGRATION LTD.', '87i Lacplesa Str.', 'Riga, Latvia, LV-1011'],
    phones: ['+371 6728 3128', '+371 6728 3180'],
    email: 'info@tiltsintegration.lv',
  },
}

const disclaimerContent = `General Disclaimer
This site may contain other proprietary notices and copyright information, the terms of which must also be observed and followed.

INFORMATION ON THIS WEB SITE IS PROVIDED "AS IS" WITHOUT ANY WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT. ANY INTERPRETATION OF THE CONTENTS, RIGHTS AND OBLIGATIONS OF THE CONTENTS OF THIS DISCLAIMER AND/OR TILTS Integration WEB SITE SHALL BE INTERPRETED IN ACCORDANCE WITH THE LAWS OF QUEBEC.

No License
Nothing on any TILTS Integration Site shall be construed as conferring any license under any of TILTS Integration's or any third party's intellectual property rights, whether by estoppel, implication, or otherwise. All intellectual property, including without limitation, trademarks, patents, trade secrets and copyrights, is the property of TILTS Integration or such third party and any unauthorized use thereof is strictly prohibited.

Authorized Use
Any person is hereby authorized to view the information available on this web site for informational purposes only. No part of the information on this site may be used, redistributed, copied or reproduced, without the prior written consent of TILTS Integration.

Privacy Policy
At TILTS Integration Limited, we are committed to maintaining the trust and confidence of our visitors to our web site. In particular, we want you to know that TILTS Integration is not in the business of selling, renting or trading email lists with other companies. But just to assure you, in our Privacy Policy, we've provided information on when and why we collect your personal information, how we use it and how we keep it secure.

Possible Errors
Information on this web site may contain technical inaccuracies or typographical errors. Information may be changed or updated without notice. TILTS Integration reserves the right to make improvements and/or changes in the products, programs and/or specifications described in this information at any time without notice.

Non-Confidential, Unrestricted Information
TILTS Integration requires that no unsolicited confidential or proprietary information be sent to TILTS Integration through its web site. NO information or materials sent to TILTS Integration, through its web site will be deemed confidential. By forwarding any information or material through this web site, you are granting TILTS Integration an unrestricted license and permission to use, reproduce, display, perform, modify, transmit and distribute those materials or information, and you also agree that TILTS Integration is free to use any ideas, concepts, know-how or techniques that you send us for any purpose whatsoever.

Linked Web Sites
Linked web sites are not under the control of TILTS Integration and TILTS Integration makes no representations whatsoever about any other web site (or information found within) which you may access through this web site. TILTS Integration provides links to you only as a convenience and the inclusion of any link does not imply endorsements or acceptance by TILTS Integration of any liability whatsoever for the contents or the use of such web site. When you access a non-TILTS Integration web site, please understand that it is independent from TILTS Integration, and that TILTS Integration has no control over the contents on that web site. It is up to you to take precautions to ensure that whatever you select for your use is free of such items as viruses, worms, trojan horses and other items of a destructive nature.

IN NO EVENT WILL TILTS Integration BE LIABLE TO ANY PARTY FOR ANY DIRECT, INDIRECT, SPECIAL OR OTHER CONSEQUENTIAL DAMAGES WITH ANY USE OF THIS WEBSITE, OR ON ANY OTHER HYPERLINKED WEBSITE INCLUDING, WITHOUT LIMITATION, ANY LOST PROFITS, BUSINESS INTERRUPTION, LOSS OF PROGRAMS OR OTHER DATA ON YOUR INFORMATION HANDLING SYSTEM OR OTHERWISE, EVEN IF WE ARE EXPRESSLY ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. THE ENTIRE RISK ARISING OUT OF THE USE OF ANY INFORMATION FOUND HEREIN REMAINS WITH THE RECIPIENT.`

export default function Footer() {
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false)

  return (
    <>
      <footer className="relative bg-navy-950 text-white overflow-hidden">
        {/* Top gradient line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-500/50 to-transparent" />

        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link href="/">
                <motion.div
                  className="inline-block mb-6"
                  whileHover={{ scale: 1.02 }}
                >
                  <Logo size="lg" showText={true} variant="dark" />
                </motion.div>
              </Link>

              <p className="text-white/60 mb-6 max-w-sm leading-relaxed">
                Leading integrator in television, broadcasting, and
                telecommunications in the Baltic market since 2001.
              </p>
            </div>

            {/* Links Columns */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
                Solutions
              </h4>
              <ul className="space-y-3">
                {footerLinks.solutions.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-electric-400 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-electric-400 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
                Contact
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-electric-400 mt-0.5 flex-shrink-0" />
                  <span className="text-white/60 text-sm leading-relaxed">
                    {footerLinks.contact.address.join(', ')}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-electric-400 mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    {footerLinks.contact.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s/g, '')}`}
                        className="block text-white/60 hover:text-electric-400 transition-colors text-sm"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-electric-400 mt-0.5 flex-shrink-0" />
                  <a
                    href={`mailto:${footerLinks.contact.email}`}
                    className="text-white/60 hover:text-electric-400 transition-colors text-sm"
                  >
                    {footerLinks.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="py-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm font-mono">
              &copy; {new Date().getFullYear()} TILTS Integration. All rights reserved.
            </p>

            <div className="flex items-center gap-6 text-sm">
              <button
                onClick={() => setIsDisclaimerOpen(true)}
                className="text-white/40 hover:text-white/60 transition-colors"
              >
                Disclaimer
              </button>
              <span className="text-white/20 font-mono text-xs">
                LV40003534395
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Disclaimer Modal */}
      <AnimatePresence>
        {isDisclaimerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsDisclaimerOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl max-h-[80vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-navy-100 px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-navy-900">Disclaimer</h2>
                <button
                  onClick={() => setIsDisclaimerOpen(false)}
                  className="p-2 hover:bg-navy-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-navy-600" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)]">
                <div className="prose prose-sm max-w-none text-navy-700 whitespace-pre-wrap">
                  {disclaimerContent}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
