import { useContext, createContext, ReactNode, useState, useCallback } from "react"
import { mockAttendees, mockBooths, mockSponsors, mockTransactions } from "@/lib/mock-data"
import type { Attendee, Booth, Sponsor, Transaction } from "@/lib/mock-data"

interface OSStateContextType {
  attendees: Attendee[]
  booths: Booth[]
  sponsors: Sponsor[]
  transactions: Transaction[]
  cart: { tier: string; quantity: number } | null
  setCart: (cart: { tier: string; quantity: number } | null) => void
  addAttendee: (attendee: Attendee) => void
  updateBoothStatus: (boothId: string, status: "available" | "reserved" | "sold") => void
  addTransaction: (transaction: Transaction) => void
}

export const OSStateContext = createContext<OSStateContextType | undefined>(undefined)

export const useOSState = () => {
  const context = useContext(OSStateContext)
  if (!context) {
    throw new Error("useOSState must be used within OSStateProvider")
  }
  return context
}

export const OSStateProvider = ({ children }: { children: ReactNode }) => {
  const [attendees, setAttendees] = useState<Attendee[]>(mockAttendees)
  const [booths, setBooths] = useState<Booth[]>(mockBooths)
  const [sponsors, setSponsors] = useState<Sponsor[]>(mockSponsors)
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions)
  const [cart, setCart] = useState<{ tier: string; quantity: number } | null>(null)

  const addAttendee = useCallback((attendee: Attendee) => {
    setAttendees((prev) => [...prev, attendee])
  }, [])

  const updateBoothStatus = useCallback((boothId: string, status: "available" | "reserved" | "sold") => {
    setBooths((prev) => prev.map((booth) => (booth.id === boothId ? { ...booth, status } : booth)))
  }, [])

  const addTransaction = useCallback((transaction: Transaction) => {
    setTransactions((prev) => [...prev, transaction])
  }, [])

  return (
    <OSStateContext.Provider
      value={{
        attendees,
        booths,
        sponsors,
        transactions,
        cart,
        setCart,
        addAttendee,
        updateBoothStatus,
        addTransaction,
      }}
    >
      {children}
    </OSStateContext.Provider>
  )
}
