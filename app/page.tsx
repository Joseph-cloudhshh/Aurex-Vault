"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Shield, Lock, Globe, ChevronRight } from "lucide-react"

function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 animated-gradient" />
      
      {/* Light trails */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute h-[1px] w-[300px]"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(198, 167, 94, 0.4), transparent)',
            top: `${15 + i * 15}%`,
            left: '-300px',
            animation: `light-trail ${8 + i * 2}s linear infinite`,
            animationDelay: `${i * 1.5}s`,
          }}
        />
      ))}
      
      {/* Subtle grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(198, 167, 94, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(198, 167, 94, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B0B0C]/50 to-[#0B0B0C]" />
    </div>
  )
}

function GlobeVisualization() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Outer rings */}
      <div className="absolute w-[500px] h-[500px] rounded-full border border-[#C6A75E]/10 animate-[spin_60s_linear_infinite]" />
      <div className="absolute w-[400px] h-[400px] rounded-full border border-[#C6A75E]/20 animate-[spin_45s_linear_infinite_reverse]" />
      <div className="absolute w-[300px] h-[300px] rounded-full border border-[#C6A75E]/30 animate-[spin_30s_linear_infinite]" />
      
      {/* Central globe */}
      <div className="relative w-[200px] h-[200px]">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#0A2540] via-[#1A1A1D] to-[#0B0B0C] gold-glow" />
        <div className="absolute inset-2 rounded-full border border-[#C6A75E]/40" />
        
        {/* Route lines */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#C6A75E" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <ellipse cx="100" cy="100" rx="80" ry="30" fill="none" stroke="url(#routeGradient)" strokeWidth="0.5" opacity="0.6" />
          <ellipse cx="100" cy="100" rx="60" ry="50" fill="none" stroke="url(#routeGradient)" strokeWidth="0.5" opacity="0.4" transform="rotate(60 100 100)" />
          <ellipse cx="100" cy="100" rx="70" ry="40" fill="none" stroke="url(#routeGradient)" strokeWidth="0.5" opacity="0.5" transform="rotate(-30 100 100)" />
        </svg>
        
        {/* Glowing points */}
        {[
          { top: '20%', left: '50%' },
          { top: '40%', left: '80%' },
          { top: '70%', left: '30%' },
          { top: '60%', left: '70%' },
          { top: '35%', left: '25%' },
        ].map((pos, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-[#C6A75E] pulse-indicator"
            style={{ 
              top: pos.top, 
              left: pos.left, 
              transform: 'translate(-50%, -50%)',
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default function LandingPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#0B0B0C] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#C6A75E] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#0B0B0C] relative overflow-hidden">
      <AnimatedBackground />
      
      {/* Navigation */}
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex items-center justify-between px-8 py-6 lg:px-16"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C6A75E] to-[#A89050] flex items-center justify-center">
            <Shield className="w-5 h-5 text-[#0B0B0C]" />
          </div>
          <span className="font-serif text-xl tracking-wide text-[#F5F5F7]">Aurex Vault</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="/terms" className="text-sm text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury">
            Terms
          </Link>
          <Link href="/track" className="text-sm text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury">
            Track Shipment
          </Link>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center min-h-[calc(100vh-88px)] px-8 lg:px-16 pb-16">
        {/* Left content */}
        <div className="flex-1 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <div className="w-2 h-2 rounded-full bg-[#C6A75E] pulse-indicator" />
              <span className="text-xs text-[#9A9A9D] uppercase tracking-widest">Elite Logistics Network</span>
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.1] mb-6 text-balance"
          >
            Logistics{' '}
            <span className="text-[#C6A75E]">Without</span>{' '}
            Limits.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-[#9A9A9D] mb-12 max-w-lg leading-relaxed"
          >
            For assets that demand discretion, precision, and prestige.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/track"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#C6A75E] to-[#D4B96E] text-[#0B0B0C] font-medium rounded-lg gold-glow-hover transition-luxury"
            >
              <Lock className="w-4 h-4" />
              Access Vault
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              href="/track"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 glass text-[#F5F5F7] font-medium rounded-lg hover:border-[#C6A75E]/30 transition-luxury"
            >
              <Globe className="w-4 h-4 text-[#C6A75E]" />
              Track Shipment
            </Link>
          </motion.div>
        </div>
        
        {/* Right visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex-1 w-full h-[500px] mt-16 lg:mt-0"
        >
          <GlobeVisualization />
        </motion.div>
      </div>

      {/* Features strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative z-10 border-t border-[#2A2A2D]"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#2A2A2D]">
          {[
            { icon: Shield, title: 'Maximum Security', desc: 'Armed escort & biometric containers' },
            { icon: Lock, title: 'Total Discretion', desc: 'Encrypted & confidential handling' },
            { icon: Globe, title: 'Global Network', desc: 'Private cargo aircraft worldwide' },
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-5 px-8 lg:px-16 py-8 group hover:bg-[#1A1A1D]/50 transition-luxury">
              <div className="w-12 h-12 rounded-lg bg-[#1A1A1D] flex items-center justify-center group-hover:bg-[#C6A75E]/10 transition-luxury">
                <feature.icon className="w-5 h-5 text-[#C6A75E]" />
              </div>
              <div>
                <h3 className="font-medium text-[#F5F5F7] mb-1">{feature.title}</h3>
                <p className="text-sm text-[#9A9A9D]">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#2A2A2D] px-8 lg:px-16 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#9A9A9D]">
            &copy; {new Date().getFullYear()} Aurex Vault. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="text-xs text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury">
              Terms & Conditions
            </Link>
            <Link href="/track" className="text-xs text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury">
              Client Portal
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
