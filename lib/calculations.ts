// Ticket price calculations
export const getTicketPrice = (tier: "explorer" | "developer" | "executive"): number => {
  const prices = {
    explorer: 199,
    developer: 599,
    executive: 1499,
  }
  return prices[tier]
}

// Calculate ticket subtotal
export const calculateTicketSubtotal = (tier: "explorer" | "developer" | "executive", quantity: number): number => {
  return getTicketPrice(tier) * quantity
}

// Calculate tax (10%)
export const calculateTax = (amount: number): number => {
  return Math.round(amount * 0.1 * 100) / 100
}

// Calculate total with tax
export const calculateTotal = (subtotal: number): number => {
  return subtotal + calculateTax(subtotal)
}

// Network gas fee for P2P trades (5%)
export const calculateNetworkGasFee = (amount: number): number => {
  return Math.round(amount * 0.05 * 100) / 100
}

// Calculate P2P trade total
export const calculateP2PTradeTotal = (boothPrice: number): number => {
  const gasFee = calculateNetworkGasFee(boothPrice)
  return boothPrice + gasFee
}

// Calculate TVL (Total Value Locked)
export const calculateTVL = (tickets: number, booths: number, sponsorships: number): number => {
  return tickets + booths + sponsorships
}

// Calculate revenue from tickets
export const calculateTicketRevenue = (attendees: any[]): number => {
  return attendees.reduce((total, attendee) => {
    const tierPrice = getTicketPrice(attendee.tier)
    return total + tierPrice * attendee.quantity
  }, 0)
}

// Calculate revenue from booths
export const calculateBoothRevenue = (booths: any[]): number => {
  return booths.filter((b: any) => b.status === "sold").reduce((total, booth: any) => total + booth.price, 0)
}

// Calculate revenue from sponsorships
export const calculateSponsorshipRevenue = (sponsors: any[]): number => {
  return sponsors
    .filter((s: any) => s.status === "paid" || s.status === "approved")
    .reduce((total, sponsor: any) => total + sponsor.amount, 0)
}

// Format currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

// Generate unique QR ID
export const generateQRId = (): string => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let result = "QR-"
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

// Calculate booking fee for booths (typically 5% or flat fee)
export const calculateBookingFee = (boothPrice: number): number => {
  return Math.round(boothPrice * 0.05 * 100) / 100
}
