'use client'

import Image from 'next/image'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showText?: boolean
  className?: string
  variant?: 'light' | 'dark'
}

export default function Logo({
  size = 'md',
  showText = true,
  className = '',
  variant = 'light',
}: LogoProps) {
  const sizes = {
    sm: { icon: 32, text: 'text-base', subtext: 'text-[8px]' },
    md: { icon: 44, text: 'text-lg', subtext: 'text-[9px]' },
    lg: { icon: 60, text: 'text-xl', subtext: 'text-[10px]' },
    xl: { icon: 80, text: 'text-2xl', subtext: 'text-xs' },
  }

  const { icon, text, subtext } = sizes[size]

  const textColor = variant === 'dark' ? 'text-white' : 'text-navy-900'
  const subtextColor = variant === 'dark' ? 'text-white/60' : 'text-navy-500'

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src="/logo_tilts.gif"
        alt="TILTS Integration Logo"
        width={icon}
        height={icon}
        className="flex-shrink-0"
        unoptimized
      />
      {showText && (
        <div className="flex flex-col">
          <span className={`${text} font-bold tracking-tight`}>
            <span className="text-cyan-400">TILTS</span>
            <span className={textColor}> INTEGRATION</span>
          </span>
          {(size === 'lg' || size === 'xl') && (
            <span className={`${subtext} font-mono ${subtextColor} tracking-widest uppercase`}>
              Broadcasting & Telecommunications
            </span>
          )}
        </div>
      )}
    </div>
  )
}

// Standalone large logo for hero sections
export function LogoLarge({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <Image
        src="/logo_tilts.gif"
        alt="TILTS Integration Logo"
        width={120}
        height={120}
        className="mb-4"
        unoptimized
      />
      <div className="text-center">
        <h1 className="text-3xl font-bold">
          <span className="text-cyan-500">TILTS</span>
          <span className="text-navy-900"> INTEGRATION</span>
        </h1>
        <p className="text-sm font-mono text-navy-500 tracking-widest uppercase mt-1">
          Broadcasting & Telecommunications
        </p>
      </div>
    </div>
  )
}
