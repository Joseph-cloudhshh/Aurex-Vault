export interface ShipmentItem {
  name: string
  quantity?: number
  description?: string
}

export interface Shipment {
  id: string
  date: string
  route: {
    from: string
    to: string
  }
  declaredValue: number
  status: 'Delivered' | 'In Transit' | 'Pending' | 'Processing' | 'Out for Delivery'
  contents: ShipmentItem[]
  transportMethod: string
  security: string[]
  insurance: string
  deliveryDuration: string
  isHighlight?: boolean
}

export const clientProfile = {
  name: "Jason Momoa",
  tier: "Aurex Black Member",
  totalShipments: 27,
  totalDeclaredValue: "$145,000,000+",
  status: "Active Client",
  memberSince: "2021",
}

export const currentShipment: Shipment = {
  id: "AV-00127",
  date: "March 2026",
  route: {
    from: "Los Angeles",
    to: "Missouri Secure Facility",
  },
  declaredValue: 1200000,
  status: "Out for Delivery",
  contents: [
    { name: "Diamond Tennis Bracelet", description: "18K white gold, 12.5ct total weight, VVS clarity" },
    { name: "Emerald Cut Diamond Ring", description: "Size 6, platinum setting, 4.8ct center stone, D color" },
    { name: "Cartier Love Bracelet", description: "18K rose gold with pavé diamonds" },
    { name: "Pearl Necklace", description: "South Sea pearls, 18K gold clasp, graduated strand" },
    { name: "Chopard Happy Diamonds Watch", description: "Ladies 36mm, mother of pearl dial" },
    { name: "Van Cleef & Arpels Earrings", description: "Alhambra collection, diamond and onyx" },
  ],
  transportMethod: "Armored ground transport with security detail",
  security: ["Armed escort", "Biometric lock containers", "24/7 GPS tracking", "Real-time monitoring"],
  insurance: "Full premium coverage - $1,500,000",
  deliveryDuration: "Estimated 12-24 hours",
}

export const currentShipmentUpdates = [
  { time: "Mar 26, 2026 - 21:45 PST", status: "Shipment Created - Los Angeles Origin", type: "created" },
  { time: "Mar 26, 2026 - 22:30 PST", status: "Security Clearance Approved", type: "processing" },
  { time: "Mar 26, 2026 - 23:15 PST", status: "Departed Los Angeles - En Route", type: "location" },
  { time: "Mar 27, 2026 - 06:30 CST", status: "Arrived at Kansas City Hub", type: "location" },
  { time: "Mar 27, 2026 - 08:15 CST", status: "Out for Delivery to Missouri Secure Facility", type: "delivery" },
]

export const shipmentHistory: Shipment[] = [
  // Meili Vodka shipments (10 total)
  {
    id: "AV-99182",
    date: "July 2025",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 5200000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },
  {
    id: "AV-98754",
    date: "June 2025",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 4800000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },
  {
    id: "AV-98321",
    date: "May 2025",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 5500000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },
  {
    id: "AV-97890",
    date: "April 2025",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 4500000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },
  {
    id: "AV-97456",
    date: "March 2025",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 6000000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },
  {
    id: "AV-97012",
    date: "February 2025",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 5100000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },
  {
    id: "AV-96578",
    date: "January 2025",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 3200000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },
  {
    id: "AV-96144",
    date: "December 2025",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 5800000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },
  {
    id: "AV-95710",
    date: "November 2025",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 4200000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },
  {
    id: "AV-95276",
    date: "October 2025",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 3800000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },

  // Luxury goods shipments (13 total)
  {
    id: "AV-94842",
    date: "September 2025",
    route: { from: "Geneva", to: "Los Angeles" },
    declaredValue: 8500000,
    status: "Delivered",
    contents: [
      { name: "Patek Philippe Collection", quantity: 3, description: "Limited edition timepieces" },
      { name: "Cartier Jewelry Set", description: "Platinum and diamond collection" },
    ],
    transportMethod: "Private jet escort",
    security: ["Armed escort", "Biometric vault", "Satellite tracking"],
    insurance: "Full premium coverage",
    deliveryDuration: "12-24 hours",
  },
  {
    id: "AV-94408",
    date: "August 2025",
    route: { from: "Hong Kong", to: "Hawaii" },
    declaredValue: 3200000,
    status: "Delivered",
    contents: [
      { name: "Jade Collection", description: "Imperial grade jade artifacts" },
      { name: "Gold Bullion", quantity: 50, description: "1kg bars" },
    ],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Climate controlled containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "36-48 hours",
  },
  {
    id: "AV-93974",
    date: "July 2025",
    route: { from: "London", to: "Los Angeles" },
    declaredValue: 12000000,
    status: "Delivered",
    contents: [
      { name: "Rare Artwork", description: "19th century oil paintings" },
      { name: "Antique Jewelry", description: "Victorian era collection" },
    ],
    transportMethod: "Climate-controlled private aircraft",
    security: ["Armed escort", "Humidity controlled", "24/7 monitoring"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-36 hours",
  },
  {
    id: "AV-93540",
    date: "June 2025",
    route: { from: "Monaco", to: "Miami" },
    declaredValue: 7800000,
    status: "Delivered",
    contents: [
      { name: "Richard Mille Watches", quantity: 5, description: "Limited editions" },
      { name: "Diamond Collection", description: "Loose certified diamonds" },
    ],
    transportMethod: "Private jet",
    security: ["Personal security detail", "Biometric containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "18-24 hours",
  },
  {
    id: "AV-93106",
    date: "May 2025",
    route: { from: "Tokyo", to: "Los Angeles" },
    declaredValue: 2100000,
    status: "Delivered",
    contents: [
      { name: "Luxury Accessories", description: "Designer handbag collection" },
      { name: "Fine Jewelry", description: "Custom pieces" },
    ],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Tracked containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
  },
  {
    id: "AV-92672",
    date: "April 2025",
    route: { from: "Dubai", to: "New York" },
    declaredValue: 15000000,
    status: "Delivered",
    contents: [
      { name: "Rare Gemstones", description: "Certified colored diamonds" },
      { name: "Gold Artifacts", description: "Historical pieces" },
    ],
    transportMethod: "Private jet with security detail",
    security: ["Armed escort", "Biometric vault", "Insurance agent aboard"],
    insurance: "Full premium coverage",
    deliveryDuration: "12-18 hours",
  },
  {
    id: "AV-92238",
    date: "March 2025",
    route: { from: "Paris", to: "Hawaii" },
    declaredValue: 4500000,
    status: "Delivered",
    contents: [
      { name: "Haute Couture Collection", description: "Custom designer pieces" },
      { name: "Luxury Accessories", description: "Limited edition items" },
    ],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Climate controlled"],
    insurance: "Full premium coverage",
    deliveryDuration: "36-48 hours",
  },
  {
    id: "AV-91804",
    date: "February 2025",
    route: { from: "Zurich", to: "Los Angeles" },
    declaredValue: 9200000,
    status: "Delivered",
    contents: [
      { name: "Swiss Watch Collection", quantity: 8, description: "Various luxury brands" },
      { name: "Investment Grade Diamonds", description: "GIA certified" },
    ],
    transportMethod: "Private jet escort",
    security: ["Personal security detail", "Biometric containers", "Real-time tracking"],
    insurance: "Full premium coverage",
    deliveryDuration: "12-24 hours",
  },
  {
    id: "AV-91370",
    date: "January 2025",
    route: { from: "Singapore", to: "Hawaii" },
    declaredValue: 6700000,
    status: "Delivered",
    contents: [
      { name: "Rare Collectibles", description: "Limited edition memorabilia" },
      { name: "Fine Art Pieces", description: "Contemporary collection" },
    ],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Humidity controlled containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-36 hours",
  },
  {
    id: "AV-00089",
    date: "January 2026",
    route: { from: "Milan", to: "Los Angeles" },
    declaredValue: 3400000,
    status: "Delivered",
    contents: [
      { name: "Designer Fashion Collection", description: "Spring runway pieces" },
      { name: "Jewelry", description: "Custom Italian designs" },
    ],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Climate controlled"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-36 hours",
  },
  {
    id: "AV-00056",
    date: "February 2026",
    route: { from: "Amsterdam", to: "Hawaii" },
    declaredValue: 18500000,
    status: "Delivered",
    contents: [
      { name: "Rare Artwork", description: "17th century Dutch masters" },
      { name: "Antique Jewelry", description: "Royal estate collection" },
    ],
    transportMethod: "Climate-controlled private jet",
    security: ["Armed escort", "Art conservation specialist aboard", "24/7 monitoring"],
    insurance: "Full premium coverage",
    deliveryDuration: "18-24 hours",
  },
  {
    id: "AV-00078",
    date: "February 2026",
    route: { from: "Los Angeles", to: "Dubai" },
    declaredValue: 4100000,
    status: "Delivered",
    contents: [{ name: "Meili Vodka", quantity: 10000, description: "Premium bottles - Special Edition" }],
    transportMethod: "Private cargo aircraft",
    security: ["Armed escort", "Biometric lock containers"],
    insurance: "Full premium coverage",
    deliveryDuration: "24-48 hours",
    isHighlight: true,
  },
  {
    id: "AV-00101",
    date: "March 2026",
    route: { from: "Geneva", to: "Los Angeles" },
    declaredValue: 7200000,
    status: "Delivered",
    contents: [
      { name: "Rolex Collection", quantity: 12, description: "Vintage and limited editions" },
      { name: "Diamond Bracelet", description: "Custom tennis bracelet, 45ct" },
    ],
    transportMethod: "Private jet escort",
    security: ["Personal security detail", "Biometric vault"],
    insurance: "Full premium coverage",
    deliveryDuration: "12-18 hours",
  },
]

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function getStatusColor(status: Shipment['status']): string {
  switch (status) {
    case 'Delivered':
      return 'text-emerald-400'
    case 'In Transit':
      return 'text-[#C6A75E]'
    case 'Out for Delivery':
      return 'text-[#C6A75E]'
    case 'Pending':
      return 'text-amber-400'
    case 'Processing':
      return 'text-blue-400'
    default:
      return 'text-[#9A9A9D]'
  }
}

export function getStatusBgColor(status: Shipment['status']): string {
  switch (status) {
    case 'Delivered':
      return 'bg-emerald-400/10 border-emerald-400/20'
    case 'In Transit':
      return 'bg-[#C6A75E]/10 border-[#C6A75E]/20'
    case 'Out for Delivery':
      return 'bg-[#C6A75E]/10 border-[#C6A75E]/20'
    case 'Pending':
      return 'bg-amber-400/10 border-amber-400/20'
    case 'Processing':
      return 'bg-blue-400/10 border-blue-400/20'
    default:
      return 'bg-[#2A2A2D] border-[#2A2A2D]'
  }
}
