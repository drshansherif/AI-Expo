'use client'

import { useState } from 'react'
import { HeroSection } from './hero-section'
import { TicketTiers } from './ticket-tiers'
import { SmartCart } from './smart-cart'
import { DigitalTicket } from './digital-ticket'
import { MobileHandheldOS } from './mobile-handheld-os'
import { motion } from 'framer-motion'

type AttendeeView = 'hero' | 'browse' | 'cart' | 'ticket' | 'mobile'

export function AttendeeModule() {
  const [view, setView] = useState<AttendeeView>('hero')

  return (
    <div className="space-y-8">
      {/* View Router */}
      {view === 'hero' && <HeroSection onContinue={() => setView('browse')} />}

      {view === 'browse' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <TicketTiers onSelectTier={() => setView('cart')} />
        </motion.div>
      )}

      {view === 'cart' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <SmartCart onPurchase={() => setView('ticket')} onBack={() => setView('browse')} />
        </motion.div>
      )}

      {view === 'ticket' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <DigitalTicket onViewMore={() => setView('mobile')} />
        </motion.div>
      )}

      {view === 'mobile' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <MobileHandheldOS onBack={() => setView('ticket')} />
        </motion.div>
      )}
    </div>
  )
}
