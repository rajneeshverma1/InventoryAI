'use client'

import { useState } from 'react'

interface RollingButtonProps {
  children: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export function RollingButton({ children, variant = 'primary', className = '' }: RollingButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  const baseStyles = 'relative px-8 py-4 text-base font-semibold rounded-full transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900 min-w-[180px] overflow-hidden'
  
  const variantStyles = {
    primary: 'bg-black hover:bg-slate-900 text-white hover:shadow-xl hover:shadow-white/20',
    secondary: 'bg-white hover:bg-slate-100 text-black hover:shadow-xl'
  }

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-6 flex items-center justify-center">
        {/* Current text that slides up */}
        <span
          className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{
            transform: isHovered ? 'translateY(-100%)' : 'translateY(0)',
            opacity: isHovered ? 0 : 1
          }}
        >
          {children}
        </span>
        
        {/* New text that slides in from bottom */}
        <span
          className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{
            transform: isHovered ? 'translateY(0)' : 'translateY(100%)',
            opacity: isHovered ? 1 : 0
          }}
        >
          {children}
        </span>
      </div>
    </button>
  )
}
