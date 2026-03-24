'use client'

import { useOSState } from '@/hooks/useOSState'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Download, Share2, Smartphone } from 'lucide-react'
import { generateQRId } from '@/lib/calculations'
import { useState } from 'react'
import { ticketTiers } from '@/lib/mock-data'

interface DigitalTicketProps {
  onViewMore: () => void
}

export function DigitalTicket({ onViewMore }: DigitalTicketProps) {
  const { cart } = useOSState()
  const [qrId] = useState(generateQRId())
  const tierData = ticketTiers.find((t) => t.id === cart?.tier)
  
  if (!cart) return null

  const tierNames: Record<string, string> = {
    explorer: 'Neural Explorer',
    developer: 'Core Developer',
    executive: 'Synapse Executive',
  }

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="text-center space-y-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="text-3xl font-bold text-foreground">
          Purchase <span className="text-accent text-glow">Confirmed!</span>
        </h3>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Your digital pass has been generated. Scan your QR code at the event entrance or show it on your device.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Ticket Card */}
        <motion.div
          className="relative rounded-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          {/* Ticket Background */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: `linear-gradient(135deg, #00f3ff 0%, #7c3aed 100%)`,
            }}
          />

          <div className="relative bg-gradient-to-br from-card via-muted to-card border border-accent/30 p-8 space-y-6">
            {/* Header */}
            <div className="space-y-2 border-b border-accent/20 pb-4">
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                Event Pass
              </p>
              <h4 className="text-2xl font-bold text-foreground">{tierData?.name}</h4>
              <p className="text-sm text-accent">NEURAL-CLAW 2K26</p>
            </div>

            {/* Main Content */}
            <div className="space-y-6">
              {/* QR Code Area */}
              <div className="flex flex-col items-center space-y-4">
                <motion.div
                  className="pulse-neon w-48 h-48 bg-white rounded-lg flex items-center justify-center border-2 border-accent/50"
                  animate={{ boxShadow: ['0 0 20px rgba(0,243,255,0.3)', '0 0 40px rgba(0,243,255,0.5)', '0 0 20px rgba(0,243,255,0.3)'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="text-center space-y-2 p-4">
                    <div className="grid grid-cols-8 gap-1">
                      {[...Array(64)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 bg-black rounded-0.5"
                          animate={{ opacity: Math.random() > 0.5 ? 1 : 0.3 }}
                          transition={{ delay: Math.random() * 0.5 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
                <p className="text-xs text-muted-foreground font-mono">Show to verify entry</p>
              </div>

              {/* Details */}
              <div className="space-y-3 border-t border-accent/20 pt-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Ticket ID</p>
                    <p className="font-mono font-bold text-sm text-accent">{qrId}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase">Quantity</p>
                    <p className="font-bold text-lg text-foreground">{cart.quantity} Pass{cart.quantity > 1 ? 'es' : ''}</p>
                  </div>
                </div>
              </div>

              {/* Barcode */}
              <div className="bg-muted/50 h-12 rounded flex items-center justify-center font-mono text-xs text-muted-foreground">
                ████████ {qrId} ████████
              </div>
            </div>
          </div>
        </motion.div>

        {/* Info & Actions */}
        <motion.div
          className="space-y-6 flex flex-col justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {/* Key Info */}
          <div className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-4">
            <h4 className="font-bold text-foreground text-lg">Your Pass Details</h4>

            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-accent/20">
                <span className="text-muted-foreground">Pass Type</span>
                <span className="font-semibold text-foreground">{tierData?.name}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-accent/20">
                <span className="text-muted-foreground">Date</span>
                <span className="font-semibold text-foreground">June 25, 2026</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Valid Until</span>
                <span className="font-semibold text-foreground">Lifetime Access</span>
              </div>
            </div>
          </div>

          {/* What to Do Next */}
          <div className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-4">
            <h4 className="font-bold text-foreground">Next Steps</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="text-accent font-bold">1</span>
                <span className="text-foreground/80">Save your QR code to your phone or print it</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">2</span>
                <span className="text-foreground/80">Check your email for confirmation details</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">3</span>
                <span className="text-foreground/80">Join our community Slack for event updates</span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button onClick={onViewMore} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                <Smartphone className="w-4 h-4" />
                View Mobile Pass
              </Button>
            </motion.div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Download
              </Button>
              <Button variant="outline" className="gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
