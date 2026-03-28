"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, ArrowLeft, Search, Lock, Fingerprint, AlertCircle } from "lucide-react"

const VALID_TRACKING_NUMBER = "9400110200883217465234"

export default function TrackingPage() {
  const router = useRouter()
  const [trackingNumber, setTrackingNumber] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!trackingNumber.trim()) {
      setError("Please enter a tracking number")
      return
    }

    if (trackingNumber.trim() !== VALID_TRACKING_NUMBER) {
      setError("Invalid tracking number. Access denied.")
      return
    }

    setIsLoading(true)
    
    // Cinematic transition delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsTransitioning(true)
    
    // Wait for transition animation
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    router.push("/dashboard")
  }

  return (
    <>
      {/* Cinematic transition overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B0B0C] flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#C6A75E] to-[#A89050] flex items-center justify-center gold-glow">
                <Fingerprint className="w-10 h-10 text-[#0B0B0C]" />
              </div>
              <p className="text-[#C6A75E] font-serif text-xl">Identity Verified</p>
              <p className="text-[#9A9A9D] text-sm mt-2">Accessing secure vault...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-screen bg-[#0B0B0C] relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 animated-gradient opacity-50" />
          <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(198, 167, 94, 0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(198, 167, 94, 0.5) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
            }}
          />
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-8 py-6 lg:px-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C6A75E] to-[#A89050] flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#0B0B0C]" />
            </div>
            <span className="font-serif text-xl tracking-wide text-[#F5F5F7]">Aurex Vault</span>
          </Link>
          
          <Link 
            href="/" 
            className="flex items-center gap-2 text-sm text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </nav>

        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-88px)] px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md"
          >
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#1A1A1D] border border-[#2A2A2D] mb-6">
                <Lock className="w-7 h-7 text-[#C6A75E]" />
              </div>
              <h1 className="font-serif text-3xl md:text-4xl text-[#F5F5F7] mb-3">
                Secure Access
              </h1>
              <p className="text-[#9A9A9D]">
                Enter your tracking number to access your shipment vault
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="glass rounded-xl p-6">
                <label 
                  htmlFor="tracking" 
                  className="block text-xs uppercase tracking-widest text-[#9A9A9D] mb-3"
                >
                  Tracking Number
                </label>
                <div className="relative">
                  <input
                    id="tracking"
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => {
                      setTrackingNumber(e.target.value)
                      setError("")
                    }}
                    placeholder="Enter tracking number"
                    className="w-full bg-[#0B0B0C] border border-[#2A2A2D] rounded-lg px-4 py-4 font-mono text-[#F5F5F7] placeholder:text-[#9A9A9D]/50 focus:outline-none focus:border-[#C6A75E]/50 focus:ring-1 focus:ring-[#C6A75E]/20 transition-luxury"
                    disabled={isLoading}
                  />
                  <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9A9A9D]" />
                </div>

                {/* Error message */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2 mt-4 text-sm text-red-400"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#C6A75E] to-[#D4B96E] text-[#0B0B0C] font-medium rounded-lg gold-glow-hover transition-luxury disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-[#0B0B0C] border-t-transparent rounded-full animate-spin" />
                    Verifying Access...
                  </>
                ) : (
                  <>
                    <Fingerprint className="w-5 h-5" />
                    Access Vault
                  </>
                )}
              </button>
            </form>

            {/* Support info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-8 text-center"
            >
              <p className="text-xs text-[#9A9A9D]/60">
                Need assistance? Contact your dedicated concierge at{' '}
                <span className="text-[#C6A75E]/70">1-302-722-9207</span>
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Security badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-xs text-[#9A9A9D]/50"
        >
          <Shield className="w-3 h-3" />
          256-bit AES Encrypted Connection
        </motion.div>
      </main>
    </>
  )
}
