export interface Attendee {
  id: string
  name: string
  email: string
  tier: "explorer" | "developer" | "executive"
  qrId: string
  purchasedAt: Date
  quantity: number
}

export interface Booth {
  id: string
  name: string
  status: "available" | "reserved" | "sold"
  price: number
  x: number
  y: number
  size: number
}

export interface Sponsor {
  id: string
  company: string
  tier: "titanium" | "cobalt" | "silicon"
  amount: number
  status: "pending" | "approved" | "paid"
}

export interface Transaction {
  id: string
  type: "ticket" | "booth" | "sponsor" | "p2p_trade"
  amount: number
  timestamp: Date
  description: string
}

// Mock attendees
export const mockAttendees: Attendee[] = [
  {
    id: "att-001",
    name: "Alex Rivera",
    email: "alex@example.com",
    tier: "developer",
    qrId: "QR-8F4K2X9L",
    purchasedAt: new Date("2024-03-15"),
    quantity: 1,
  },
  {
    id: "att-002",
    name: "Jordan Smith",
    email: "jordan@example.com",
    tier: "executive",
    qrId: "QR-P7Q3M1N8",
    purchasedAt: new Date("2024-03-10"),
    quantity: 2,
  },
  {
    id: "att-003",
    name: "Casey Morgan",
    email: "casey@example.com",
    tier: "explorer",
    qrId: "QR-R5S2J9K4",
    purchasedAt: new Date("2024-03-20"),
    quantity: 1,
  },
]

// Mock booths
export const mockBooths: Booth[] = [
  { id: "booth-1", name: "Cloud Computing Zone", status: "sold", price: 5000, x: 10, y: 10, size: 150 },
  { id: "booth-2", name: "AI & ML Pavilion", status: "available", price: 4500, x: 170, y: 10, size: 150 },
  { id: "booth-3", name: "Web3 Nexus", status: "reserved", price: 5500, x: 330, y: 10, size: 150 },
  { id: "booth-4", name: "DevTools Hub", status: "available", price: 3500, x: 10, y: 170, size: 150 },
  { id: "booth-5", name: "Security Center", status: "sold", price: 5000, x: 170, y: 170, size: 150 },
  { id: "booth-6", name: "Open Booth Space", status: "available", price: 3000, x: 330, y: 170, size: 150 },
  { id: "booth-7", name: "Enterprise Solutions", status: "available", price: 6000, x: 10, y: 330, size: 150 },
  { id: "booth-8", name: "Startup Incubator", status: "reserved", price: 2500, x: 170, y: 330, size: 150 },
  { id: "booth-9", name: "Partner Lounge", status: "available", price: 4000, x: 330, y: 330, size: 150 },
]

// Mock sponsors
export const mockSponsors: Sponsor[] = [
  {
    id: "sponsor-1",
    company: "TechCorp Inc",
    tier: "titanium",
    amount: 150000,
    status: "paid",
  },
  {
    id: "sponsor-2",
    company: "CloudNine Systems",
    tier: "cobalt",
    amount: 65000,
    status: "approved",
  },
  {
    id: "sponsor-3",
    company: "DataFlow Solutions",
    tier: "silicon",
    amount: 25000,
    status: "pending",
  },
  {
    id: "sponsor-4",
    company: "NeuralNet Labs",
    tier: "cobalt",
    amount: 65000,
    status: "paid",
  },
]

// Mock transactions
export const mockTransactions: Transaction[] = [
  {
    id: "txn-001",
    type: "ticket",
    amount: 599,
    timestamp: new Date("2024-03-15T10:30:00"),
    description: "Core Developer Ticket - Jordan Smith",
  },
  {
    id: "txn-002",
    type: "sponsor",
    amount: 150000,
    timestamp: new Date("2024-03-12T14:20:00"),
    description: "Titanium Sponsorship - TechCorp Inc",
  },
  {
    id: "txn-003",
    type: "booth",
    amount: 5000,
    timestamp: new Date("2024-03-18T09:15:00"),
    description: "Cloud Computing Zone Booth - Sold",
  },
  {
    id: "txn-004",
    type: "p2p_trade",
    amount: 4750,
    timestamp: new Date("2024-03-19T16:45:00"),
    description: "P2P Secondary Booth Trade (5% gas: $250)",
  },
  {
    id: "txn-005",
    type: "ticket",
    amount: 199,
    timestamp: new Date("2024-03-20T11:00:00"),
    description: "Neural Explorer Ticket - Casey Morgan",
  },
]

// Ticket tier definitions
export const ticketTiers = [
  {
    id: "explorer",
    name: "Neural Explorer",
    price: 199,
    features: [
      "General admission",
      "Expo floor access",
      "Networking events",
      "Digital badge",
    ],
    color: "from-blue-500 to-cyan-400",
  },
  {
    id: "developer",
    name: "Core Developer",
    price: 599,
    features: [
      "All Explorer benefits",
      "VIP networking lounge",
      "Technical workshops",
      "T-shirt & swag",
      "Priority support",
    ],
    color: "from-purple-500 to-pink-400",
  },
  {
    id: "executive",
    name: "Synapse Executive",
    price: 1499,
    features: [
      "All Developer benefits",
      "Private roundtables",
      "Exclusive dinner",
      "Lifetime access",
      "Dedicated concierge",
      "Premium swag pack",
    ],
    color: "from-amber-500 to-red-400",
  },
]

// Sponsor tiers
export const sponsorTiers = [
  {
    id: "titanium",
    name: "Titanium",
    amount: 150000,
    benefits: ["Logo on all materials", "Booth size 20x20", "4 VIP passes"],
  },
  {
    id: "cobalt",
    name: "Cobalt",
    amount: 65000,
    benefits: ["Logo on website", "Booth size 10x10", "2 VIP passes"],
  },
  {
    id: "silicon",
    name: "Silicon",
    amount: 25000,
    benefits: ["Logo in program", "Table placement", "1 VIP pass"],
  },
]
