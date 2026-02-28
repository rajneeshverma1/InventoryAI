'use client'

import { useEffect, useRef, useState } from 'react'

export function ArzuleHero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.playbackRate = 0.75 // Slower playback for smoother feel
      
      const handleLoadedData = () => {
        setIsVideoLoaded(true)
      }
      
      video.addEventListener('loadeddata', handleLoadedData)
      return () => video.removeEventListener('loadeddata', handleLoadedData)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-32">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={`absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src="/VIDEO.mp4" type="video/mp4" />
          <source src="/background.mp4" type="video/mp4" />
          <source src="/background.webm" type="video/webm" />
        </video>
        
        {/* Multi-layer Dark Overlay for depth and readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/75 via-slate-900/65 to-slate-900/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-pink-900/20" />
        
        {/* Subtle vignette effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(15,23,42,0.4)_100%)]" />
      </div>

      {/* Hero Content */}
      <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight animate-fadeInUp">
          The AI Layer for Your
          <br />
          <span className="text-white">
            Partner Ecosystem
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-lg sm:text-xl text-white max-w-3xl mx-auto leading-relaxed font-normal animate-fadeInUp" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
          The only AI-native PRM with autonomous agents that map markets, find partners, and optimize your revenue channels.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fadeInUp" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
          <button className="px-8 py-4 bg-black hover:bg-slate-900 text-white text-base font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-white/20 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900 min-w-[180px]">
            Book a Demo
          </button>
          <button className="px-8 py-4 bg-white hover:bg-slate-100 text-black text-base font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900 min-w-[180px]">
            Request Access
          </button>
        </div>

        {/* Social Proof Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 pt-8 text-sm animate-fadeInUp" style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}>
          <div className="text-white font-medium">
            <span className="text-white font-semibold">2.4M+</span> signals monitored daily
          </div>
        </div>
      </div>
    </section>
  )
}
