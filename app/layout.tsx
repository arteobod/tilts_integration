import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'TILTS Integration | Broadcasting & Telecommunications Solutions',
  description: 'Leading integrator in television, broadcasting and telecommunications in the Baltic market. System Integration, TV Broadcasting, Data Transmission.',
  keywords: 'broadcasting, telecommunications, TV, system integration, Baltic, Latvia',
  authors: [{ name: 'TILTS Integration' }],
  creator: 'TILTS Integration',
  publisher: 'TILTS Integration',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://tiltsintegration.lv',
    title: 'TILTS Integration | Broadcasting & Telecommunications Solutions',
    description: 'Leading integrator in television, broadcasting and telecommunications in the Baltic market.',
    siteName: 'TILTS Integration',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TILTS Integration | Broadcasting & Telecommunications Solutions',
    description: 'Leading integrator in television, broadcasting and telecommunications in the Baltic market.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#3B82F6',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
