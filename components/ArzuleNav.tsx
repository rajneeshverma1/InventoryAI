'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'

const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Sign In', href: '#signin' },
]

export function ArzuleNav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null

    const handleScroll = () => {
      if (timeoutId) return

      timeoutId = setTimeout(() => {
        setIsScrolled(window.scrollY > 20)
        timeoutId = null
      }, 100)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center ${
        isScrolled
          ? 'py-2'
          : 'py-3'
      }`}
    >
      <div className={`max-w-5xl w-full mx-auto px-6 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/80 backdrop-blur-lg shadow-xl border border-white/10 rounded-full'
          : 'bg-transparent backdrop-blur-sm'
      }`}>
        <div className="flex items-center justify-between py-2">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-2 text-lg font-semibold text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg px-2 py-1 -ml-2 transition-all duration-200 hover:opacity-80"
          >
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span>Inventry AI</span>
          </a>

          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-[14px] font-medium text-white/90 hover:text-white transition-all duration-300 px-4 py-2 rounded-full group"
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ease-out" />
              </a>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center">
            <button className="px-6 py-2 bg-black hover:bg-slate-900 text-white text-[15px] font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900">
              Book a Demo
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-md"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3 border-t border-white/10 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-sm font-medium text-white/90 hover:text-white transition-colors duration-200 py-2"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <button className="w-full px-6 py-3 bg-black hover:bg-slate-900 text-white text-sm font-medium rounded-full transition-all duration-300">
                Book a Demo
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
