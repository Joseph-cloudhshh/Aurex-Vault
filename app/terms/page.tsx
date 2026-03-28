"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Shield, ArrowLeft, FileText, ChevronDown } from "lucide-react"

interface TermSection {
  id: string
  title: string
  content: React.ReactNode
}

const termsSections: TermSection[] = [
  {
    id: "service-agreement",
    title: "1. Service Agreement",
    content: (
      <div className="space-y-4 text-[#9A9A9D] leading-relaxed">
        <p>
          Aurex Vault (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) provides elite logistics services for ultra-high-value assets. By using our services, you (&ldquo;Client,&rdquo; &ldquo;you,&rdquo; or &ldquo;your&rdquo;) agree to be bound by these Terms and Conditions.
        </p>
        <p>
          Our services include but are not limited to: secure transportation, armed escort, climate-controlled storage, biometric security containers, and premium insurance coverage for assets valued at $1,000,000 USD and above.
        </p>
        <p>
          All shipments are handled under the strictest security protocols. We maintain the highest standards of discretion and confidentiality for all client transactions.
        </p>
      </div>
    ),
  },
  {
    id: "delivery-time",
    title: "2. Delivery Time Clause",
    content: (
      <div className="space-y-4 text-[#9A9A9D] leading-relaxed">
        <p className="text-[#F5F5F7] font-medium">
          Delivery timelines are estimates only and may differ due to operational, security, or international clearance factors.
        </p>
        <p>
          While we strive to maintain our quoted delivery windows, the following circumstances may affect delivery timing:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Security threat assessments requiring route modifications</li>
          <li>International customs and regulatory clearances</li>
          <li>Adverse weather conditions affecting transport safety</li>
          <li>Required security protocol verifications</li>
          <li>Biometric authentication delays</li>
          <li>Insurance verification procedures</li>
        </ul>
        <p>
          Aurex Vault reserves the right to delay delivery to ensure the safety and security of your assets. No refunds or compensation will be provided for delays caused by security measures.
        </p>
      </div>
    ),
  },
  {
    id: "dispatch-hub",
    title: "3. Dispatch Hub Policy",
    content: (
      <div className="space-y-4 text-[#9A9A9D] leading-relaxed">
        <div className="bg-[#C6A75E]/5 border border-[#C6A75E]/20 rounded-lg p-4">
          <p className="text-[#C6A75E] font-medium mb-2">Critical Information</p>
          <p className="text-[#F5F5F7]">
            When a shipment reaches an intermediate dispatch location (such as our Missouri, Denver, or Singapore facilities), a mandatory dispatch handling fee will be applied prior to final delivery.
          </p>
        </div>
        <p>
          This fee is required for:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Clearance processing and documentation verification</li>
          <li>Secure re-routing and logistics coordination</li>
          <li>Final delivery authorization and security briefing</li>
          <li>Temporary secure storage during processing</li>
          <li>Additional security personnel deployment</li>
        </ul>
        <p>
          The dispatch handling fee is calculated based on the declared value of the shipment and ranges from 2% to 5% of the total declared value. This fee must be paid in full before the shipment can proceed to its final destination.
        </p>
        <p className="text-[#F5F5F7] font-medium">
          Failure to pay the dispatch handling fee within 72 hours of arrival at the dispatch hub may result in additional storage fees of $5,000 per day.
        </p>
      </div>
    ),
  },
  {
    id: "successful-delivery",
    title: "4. Successful Delivery Fee",
    content: (
      <div className="space-y-4 text-[#9A9A9D] leading-relaxed">
        <p className="text-[#F5F5F7] font-medium">
          A final service fee may be charged upon successful completion of delivery to the recipient.
        </p>
        <p>
          This fee covers:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Final mile security escort and delivery</li>
          <li>Biometric verification of recipient identity</li>
          <li>Asset condition documentation and sign-off</li>
          <li>Insurance claim closure procedures</li>
          <li>Post-delivery monitoring period (24 hours)</li>
        </ul>
        <p>
          The successful delivery fee is typically 1% of the declared shipment value. This fee will be automatically charged to your account upon confirmation of successful delivery.
        </p>
      </div>
    ),
  },
  {
    id: "liability-insurance",
    title: "5. Liability & Insurance",
    content: (
      <div className="space-y-4 text-[#9A9A9D] leading-relaxed">
        <p>
          Full coverage insurance is available for all shipments and is highly recommended for ultra-high-value assets. Our insurance partners include Lloyd&apos;s of London and Swiss Re.
        </p>
        <p className="text-[#F5F5F7] font-medium">
          Client agrees to declared value terms at the time of shipment booking.
        </p>
        <p>
          Insurance coverage includes:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Total loss coverage up to 110% of declared value</li>
          <li>Partial damage coverage with professional restoration</li>
          <li>Theft protection with full reimbursement</li>
          <li>Act of God coverage for natural disasters</li>
        </ul>
        <p>
          Claims must be filed within 48 hours of delivery or incident. Documentation including photographs, appraisals, and incident reports are required for all claims.
        </p>
        <p>
          Aurex Vault&apos;s maximum liability for any single shipment is limited to the declared value at the time of booking, regardless of the actual value of assets shipped.
        </p>
      </div>
    ),
  },
  {
    id: "privacy-discretion",
    title: "6. Privacy & Discretion",
    content: (
      <div className="space-y-4 text-[#9A9A9D] leading-relaxed">
        <p className="text-[#F5F5F7] font-medium">
          All shipments are strictly confidential. Client data is encrypted and protected.
        </p>
        <p>
          We employ the following security measures:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>256-bit AES encryption for all digital communications</li>
          <li>Biometric access controls for physical facilities</li>
          <li>Background-checked personnel with security clearances</li>
          <li>Non-disclosure agreements with all staff and contractors</li>
          <li>Secure document destruction protocols</li>
        </ul>
        <p>
          We will never disclose client information, shipment contents, or transaction details to third parties except:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>When required by valid court order or legal process</li>
          <li>To insurance partners for claims processing</li>
          <li>To customs authorities for international shipments</li>
          <li>With explicit written client consent</li>
        </ul>
      </div>
    ),
  },
  {
    id: "payment-terms",
    title: "7. Payment Terms",
    content: (
      <div className="space-y-4 text-[#9A9A9D] leading-relaxed">
        <p>
          Payment is required prior to shipment dispatch. We accept:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>Wire transfer (preferred for transactions over $100,000)</li>
          <li>Certified check</li>
          <li>Cryptocurrency (Bitcoin, Ethereum) with 3% processing fee</li>
          <li>Letter of credit from approved financial institutions</li>
        </ul>
        <p>
          Invoices are payable within 7 days of issuance. Late payments are subject to a 2% monthly interest charge.
        </p>
        <p className="text-[#F5F5F7] font-medium">
          All fees are non-refundable once a shipment has been dispatched from its origin location.
        </p>
      </div>
    ),
  },
  {
    id: "governing-law",
    title: "8. Governing Law",
    content: (
      <div className="space-y-4 text-[#9A9A9D] leading-relaxed">
        <p>
          These Terms and Conditions shall be governed by and construed in accordance with the laws of the State of Delaware, United States, without regard to its conflict of law provisions.
        </p>
        <p>
          Any disputes arising from these terms or our services shall be resolved through binding arbitration administered by the American Arbitration Association, with proceedings held in New York, New York.
        </p>
        <p>
          The prevailing party in any arbitration or legal proceeding shall be entitled to recover reasonable attorneys&apos; fees and costs.
        </p>
      </div>
    ),
  },
]

function TermsSection({ section, isExpanded, onToggle, index }: { 
  section: TermSection
  isExpanded: boolean
  onToggle: () => void
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-[#2A2A2D] last:border-b-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <h3 className="font-serif text-xl text-[#F5F5F7] group-hover:text-[#C6A75E] transition-luxury">
          {section.title}
        </h3>
        <ChevronDown className={`w-5 h-5 text-[#C6A75E] transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
      </button>
      
      <motion.div
        initial={false}
        animate={{ 
          height: isExpanded ? 'auto' : 0,
          opacity: isExpanded ? 1 : 0 
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="pb-6">
          {section.content}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function TermsPage() {
  const [mounted, setMounted] = useState(false)
  const [expandedSections, setExpandedSections] = useState<string[]>([])

  useEffect(() => {
    setMounted(true)
    // Expand first section by default
    setExpandedSections(["service-agreement"])
  }, [])

  const toggleSection = (id: string) => {
    setExpandedSections(prev => 
      prev.includes(id) 
        ? prev.filter(s => s !== id)
        : [...prev, id]
    )
  }

  const expandAll = () => {
    setExpandedSections(termsSections.map(s => s.id))
  }

  const collapseAll = () => {
    setExpandedSections([])
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#0B0B0C] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#C6A75E] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#0B0B0C]">
      {/* Background */}
      <div className="fixed inset-0">
        <div className="absolute inset-0 animated-gradient opacity-30" />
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
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 lg:px-16 border-b border-[#2A2A2D]">
        <Link href="/" className="flex items-center gap-3">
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

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-8 py-16 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#1A1A1D] border border-[#2A2A2D] mb-6">
            <FileText className="w-7 h-7 text-[#C6A75E]" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-[#F5F5F7] mb-4">
            Terms & Conditions
          </h1>
          <p className="text-[#9A9A9D] max-w-lg mx-auto">
            Please read these terms carefully before using our elite logistics services.
          </p>
          <p className="text-xs text-[#9A9A9D]/60 mt-4">
            Last updated: March 2026
          </p>
        </motion.div>

        {/* Expand/Collapse all */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-end gap-4 mb-8"
        >
          <button
            onClick={expandAll}
            className="text-sm text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury"
          >
            Expand All
          </button>
          <span className="text-[#2A2A2D]">|</span>
          <button
            onClick={collapseAll}
            className="text-sm text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury"
          >
            Collapse All
          </button>
        </motion.div>

        {/* Sections */}
        <div className="glass rounded-xl px-8">
          {termsSections.map((section, index) => (
            <TermsSection
              key={section.id}
              section={section}
              isExpanded={expandedSections.includes(section.id)}
              onToggle={() => toggleSection(section.id)}
              index={index}
            />
          ))}
        </div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-[#9A9A9D] mb-4">
            Questions about our terms? Contact our legal team.
          </p>
          <a 
            href="mailto:legal@aurexvault.com"
            className="inline-flex items-center gap-2 text-[#C6A75E] hover:text-[#D4B96E] transition-luxury"
          >
            legal@aurexvault.com
          </a>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#2A2A2D] px-8 py-6 lg:px-16">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#9A9A9D]">
            &copy; {new Date().getFullYear()} Aurex Vault. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="text-xs text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury">
              Client Dashboard
            </Link>
            <Link href="/track" className="text-xs text-[#9A9A9D] hover:text-[#C6A75E] transition-luxury">
              Track Shipment
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
