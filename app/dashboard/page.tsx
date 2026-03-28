"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Shield,
  User,
  Package,
  MapPin,
  Clock,
  ChevronRight,
  ChevronDown,
  Lock,
  Plane,
  Truck,
  Eye,
  EyeOff,
  MessageCircle,
  FileText,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Gem,
  Watch,
  Wine,
} from "lucide-react"
import {
  clientProfile,
  currentShipment,
  currentShipmentUpdates,
  shipmentHistory,
  formatCurrency,
  getStatusColor,
  getStatusBgColor,
  type Shipment,
} from "@/lib/shipment-data"

function AnimatedCounter({ value, prefix = "", suffix = "" }: { value: number | string; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0)
  const numericValue = typeof value === 'string' ? parseInt(value.replace(/[^0-9]/g, '')) : value

  useEffect(() => {
    const duration = 1500
    const steps = 60
    const increment = numericValue / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= numericValue) {
        setDisplayValue(numericValue)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [numericValue])

  return (
    <span className="counter-animate">
      {prefix}{typeof value === 'string' && value.includes('$') ? formatCurrency(displayValue) : displayValue.toLocaleString()}{suffix}
    </span>
  )
}

function ShipmentCard({ shipment, onExpand, isExpanded }: { shipment: Shipment; onExpand: () => void; isExpanded: boolean }) {
  const getIcon = () => {
    if (shipment.isHighlight) return <Wine className="w-5 h-5 text-[#C6A75E]" />
    if (shipment.contents.some(c => c.name.toLowerCase().includes('watch'))) return <Watch className="w-5 h-5 text-[#C6A75E]" />
    return <Gem className="w-5 h-5 text-[#C6A75E]" />
  }

  return (
    <motion.div
      layout
      className={`glass rounded-xl overflow-hidden transition-luxury ${isExpanded ? 'gold-glow' : 'hover:border-[#C6A75E]/20'}`}
    >
      <button
        onClick={onExpand}
        className="w-full p-5 text-left"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#1A1A1D] flex items-center justify-center shrink-0">
              {getIcon()}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="font-mono text-sm text-[#C6A75E]">{shipment.id}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusBgColor(shipment.status)} ${getStatusColor(shipment.status)}`}>
                  {shipment.status}
                </span>
              </div>
              <p className="text-[#F5F5F7] font-medium">{shipment.route.from} → {shipment.route.to}</p>
              <p className="text-sm text-[#9A9A9D] mt-1">{shipment.date}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[#C6A75E] font-medium">{formatCurrency(shipment.declaredValue)}</p>
            <ChevronDown className={`w-4 h-4 text-[#9A9A9D] mt-2 ml-auto transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          </div>
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-[#2A2A2D]"
          >
            <div className="p-5 space-y-4">
              {/* Contents */}
              <div>
                <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-2">Contents</p>
                <ul className="space-y-1">
                  {shipment.contents.map((item, i) => (
                    <li key={i} className="text-sm text-[#F5F5F7]">
                      {item.quantity && `${item.quantity.toLocaleString()} × `}{item.name}
                      {item.description && <span className="text-[#9A9A9D]"> - {item.description}</span>}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-1">Transport</p>
                  <p className="text-sm text-[#F5F5F7]">{shipment.transportMethod}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-1">Duration</p>
                  <p className="text-sm text-[#F5F5F7]">{shipment.deliveryDuration}</p>
                </div>
              </div>

              {/* Security */}
              <div>
                <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-2">Security Protocols</p>
                <div className="flex flex-wrap gap-2">
                  {shipment.security.map((item, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded bg-[#1A1A1D] text-[#9A9A9D]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Insurance */}
              <div>
                <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-1">Insurance</p>
                <p className="text-sm text-[#F5F5F7]">{shipment.insurance}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function CurrentShipmentPanel() {
  return (
    <div className="glass rounded-xl p-6 gold-glow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-[#C6A75E] pulse-indicator" />
          <h3 className="font-serif text-xl text-[#F5F5F7]">Current Shipment</h3>
        </div>
        <span className="font-mono text-sm text-[#C6A75E]">{currentShipment.id}</span>
      </div>

      {/* Status */}
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${getStatusBgColor(currentShipment.status)} ${getStatusColor(currentShipment.status)} mb-6`}>
        <Truck className="w-4 h-4" />
        <span className="text-sm font-medium">{currentShipment.status}</span>
      </div>

      {/* Route visualization */}
      <div className="relative mb-8">
        <div className="flex items-center justify-between">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-400/10 border border-emerald-400/30 flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-xs text-emerald-400">Departed</p>
            <p className="text-sm text-[#F5F5F7] font-medium">Los Angeles</p>
          </div>

          <div className="flex-1 mx-4 relative">
            <div className="h-[2px] bg-[#2A2A2D] w-full" />
            <div className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-emerald-400 to-[#C6A75E] w-full" />
          </div>

          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-[#C6A75E]/20 border-2 border-[#C6A75E] flex items-center justify-center mx-auto mb-2 gold-glow">
              <Package className="w-5 h-5 text-[#C6A75E]" />
            </div>
            <p className="text-xs text-[#C6A75E] font-medium">Out for Delivery</p>
            <p className="text-sm text-[#F5F5F7] font-medium">Missouri Secure Facility</p>
          </div>
        </div>
      </div>

      {/* Delivery notice */}
      <div className="bg-[#C6A75E]/5 border border-[#C6A75E]/20 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <Truck className="w-5 h-5 text-[#C6A75E] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-[#C6A75E] mb-1">Out for Delivery</p>
            <p className="text-xs text-[#9A9A9D]">Your shipment is currently en route to Missouri Secure Facility for final processing and secure handoff. Dispatch handling fees apply per Terms & Conditions.</p>
          </div>
        </div>
      </div>

      {/* Status updates */}
      <div className="space-y-3 mb-6">
        <p className="text-xs uppercase tracking-widest text-[#9A9A9D]">Status Updates</p>
        {currentShipmentUpdates.map((update, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className={`w-2 h-2 rounded-full mt-1.5 ${i === currentShipmentUpdates.length - 1 ? 'bg-amber-400 pulse-indicator' : 'bg-[#C6A75E]'}`} />
            <div>
              <p className="text-sm text-[#F5F5F7]">{update.status}</p>
              <p className="text-xs text-[#9A9A9D] font-mono">{update.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Contents */}
      <div className="border-t border-[#2A2A2D] pt-6">
        <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-3">Shipment Contents</p>
        <div className="space-y-2">
          {currentShipment.contents.map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-[#2A2A2D] last:border-0">
              <div className="flex items-center gap-3">
                <Gem className="w-4 h-4 text-[#C6A75E]" />
                <span className="text-sm text-[#F5F5F7]">
                  {item.quantity && `${item.quantity}× `}{item.name}
                </span>
              </div>
              {item.description && (
                <span className="text-xs text-[#9A9A9D]">{item.description}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Value and security */}
      <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-[#2A2A2D]">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-1">Declared Value</p>
          <p className="text-xl font-medium text-[#C6A75E]">{formatCurrency(currentShipment.declaredValue)}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-1">Insurance</p>
          <p className="text-sm text-[#F5F5F7]">{currentShipment.insurance}</p>
        </div>
      </div>
    </div>
  )
}

function PricingPanel() {
  return (
    <div className="glass rounded-xl p-6">
      <h3 className="font-serif text-lg text-[#F5F5F7] mb-4">Current Shipment Pricing</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between py-2 border-b border-[#2A2A2D]">
          <span className="text-sm text-[#9A9A9D]">Base Handling Fee</span>
          <span className="text-sm text-[#F5F5F7]">$12,500</span>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-[#2A2A2D]">
          <span className="text-sm text-[#9A9A9D]">Insurance Premium (0.8%)</span>
          <span className="text-sm text-[#F5F5F7]">$9,600</span>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-[#2A2A2D]">
          <span className="text-sm text-[#9A9A9D]">Security Escort</span>
          <span className="text-sm text-[#F5F5F7]">$4,800</span>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-[#2A2A2D]">
          <span className="text-sm text-[#9A9A9D]">Secure Facility Processing</span>
          <span className="text-sm text-[#F5F5F7]">$2,400</span>
        </div>
        <div className="flex items-center justify-between py-3">
          <span className="text-sm font-medium text-[#F5F5F7]">Total Estimate</span>
          <span className="text-lg font-medium text-[#C6A75E]">$29,300</span>
        </div>
      </div>
      <p className="text-xs text-[#9A9A9D] mt-4">
        * Additional dispatch hub fees may apply. See <Link href="/terms" className="text-[#C6A75E] hover:underline">Terms & Conditions</Link>.
      </p>
    </div>
  )
}

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false)
  const [discreteMode, setDiscreteMode] = useState(false)
  const [expandedShipment, setExpandedShipment] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#0B0B0C] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#C6A75E] to-[#A89050] flex items-center justify-center gold-glow">
            <Shield className="w-8 h-8 text-[#0B0B0C]" />
          </div>
          <p className="text-[#9A9A9D]">Loading secure dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#0B0B0C]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-[#2A2A2D]">
        <div className="flex items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C6A75E] to-[#A89050] flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#0B0B0C]" />
            </div>
            <span className="font-serif text-xl tracking-wide text-[#F5F5F7]">Aurex Vault</span>
          </Link>

          <div className="flex items-center gap-4">
            {/* Discreet mode toggle */}
            <button
              onClick={() => setDiscreteMode(!discreteMode)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1A1A1D] hover:bg-[#2A2A2D] transition-luxury text-sm"
              title={discreteMode ? "Show sensitive info" : "Hide sensitive info"}
            >
              {discreteMode ? (
                <EyeOff className="w-4 h-4 text-[#9A9A9D]" />
              ) : (
                <Eye className="w-4 h-4 text-[#9A9A9D]" />
              )}
              <span className="hidden sm:inline text-[#9A9A9D]">
                {discreteMode ? "Discreet" : "Visible"}
              </span>
            </button>

            {/* Concierge button */}
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C6A75E]/10 border border-[#C6A75E]/20 hover:bg-[#C6A75E]/20 transition-luxury text-sm text-[#C6A75E]">
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Concierge</span>
            </button>

            {/* Profile */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0A2540] to-[#1A1A1D] border border-[#C6A75E]/30 flex items-center justify-center">
                <User className="w-5 h-5 text-[#C6A75E]" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="px-6 py-8 lg:px-8 max-w-7xl mx-auto">
        {/* Welcome section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="font-serif text-3xl md:text-4xl text-[#F5F5F7] mb-2">
            Welcome back, <span className={discreteMode ? "blur-sm" : ""}>{clientProfile.name}</span>.
          </h1>
          <p className="text-[#9A9A9D]">Your secure logistics dashboard</p>
        </motion.div>

        {/* Profile overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass rounded-xl p-5">
            <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-2">Member Tier</p>
            <p className="text-lg font-medium text-[#C6A75E]">{clientProfile.tier}</p>
          </div>
          <div className="glass rounded-xl p-5">
            <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-2">Total Shipments</p>
            <p className="text-lg font-medium text-[#F5F5F7]">
              <AnimatedCounter value={clientProfile.totalShipments} />
            </p>
          </div>
          <div className="glass rounded-xl p-5">
            <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-2">Total Value Shipped</p>
            <p className={`text-lg font-medium text-[#F5F5F7] ${discreteMode ? "blur-sm" : ""}`}>
              {clientProfile.totalDeclaredValue}
            </p>
          </div>
          <div className="glass rounded-xl p-5">
            <p className="text-xs uppercase tracking-widest text-[#9A9A9D] mb-2">Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 pulse-indicator" />
              <p className="text-lg font-medium text-emerald-400">{clientProfile.status}</p>
            </div>
          </div>
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left column - Current shipment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <CurrentShipmentPanel />
            <PricingPanel />

            {/* Delivery disclaimer */}
            <div className="bg-[#0A2540]/30 border border-[#0A2540] rounded-xl p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#C6A75E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#F5F5F7] mb-2">Delivery Notice</p>
                  <p className="text-xs text-[#9A9A9D] leading-relaxed">
                    Delivery times may vary depending on security clearance, customs processing, routing adjustments, and environmental conditions. Aurex Vault ensures maximum precision, but timing is not guaranteed for ultra-high-value shipments.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column - Quick actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Quick actions */}
            <div className="glass rounded-xl p-6">
              <h3 className="font-serif text-lg text-[#F5F5F7] mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 rounded-lg bg-[#1A1A1D] hover:bg-[#2A2A2D] transition-luxury group">
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-[#C6A75E]" />
                    <span className="text-sm text-[#F5F5F7]">Download Certificate</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#9A9A9D] group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full flex items-center justify-between p-3 rounded-lg bg-[#1A1A1D] hover:bg-[#2A2A2D] transition-luxury group">
                  <div className="flex items-center gap-3">
                    <Lock className="w-4 h-4 text-[#C6A75E]" />
                    <span className="text-sm text-[#F5F5F7]">Biometric Settings</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#9A9A9D] group-hover:translate-x-1 transition-transform" />
                </button>
                <Link 
                  href="/terms"
                  className="w-full flex items-center justify-between p-3 rounded-lg bg-[#1A1A1D] hover:bg-[#2A2A2D] transition-luxury group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-[#C6A75E]" />
                    <span className="text-sm text-[#F5F5F7]">Terms & Conditions</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#9A9A9D] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Security status */}
            <div className="glass rounded-xl p-6">
              <h3 className="font-serif text-lg text-[#F5F5F7] mb-4">Security Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#9A9A9D]">Biometric Lock</span>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-xs">Active</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#9A9A9D]">GPS Tracking</span>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-xs">Live</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#9A9A9D]">Armed Escort</span>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-xs">Deployed</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#9A9A9D]">Insurance</span>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-xs">Full Coverage</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Shipment history */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl text-[#F5F5F7]">Shipment History</h2>
            <span className="text-sm text-[#9A9A9D]">{shipmentHistory.length} shipments</span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {shipmentHistory.map((shipment) => (
              <ShipmentCard
                key={shipment.id}
                shipment={shipment}
                onExpand={() => setExpandedShipment(expandedShipment === shipment.id ? null : shipment.id)}
                isExpanded={expandedShipment === shipment.id}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#2A2A2D] mt-16 px-6 py-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#9A9A9D]">
            &copy; {new Date().getFullYear()} Aurex Vault. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="text-xs text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury">
              Terms & Conditions
            </Link>
            <Link href="/" className="text-xs text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury">
              Sign Out
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
