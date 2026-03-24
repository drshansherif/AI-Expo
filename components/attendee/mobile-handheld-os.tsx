'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowLeft, MapPin, Wifi, Battery, Signal } from 'lucide-react'

interface MobileHandheldOSProps {
  onBack: () => void
}

export function MobileHandheldOS({ onBack }: MobileHandheldOSProps) {

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center space-y-3">
        <h3 className="text-3xl font-bold text-foreground">
          <span className="text-accent text-glow">Handheld OS</span> View
        </h3>
        <p className="text-muted-foreground">Mobile-optimized event navigation interface</p>
      </div>

      {/* Mobile Device Frame */}
      <motion.div
        className="max-w-sm mx-auto"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="relative bg-black rounded-3xl border-8 border-black shadow-2xl">
          {/* Status Bar */}
          <div className="bg-card px-6 py-3 rounded-t-2xl border-b border-accent/20 flex justify-between items-center text-xs">
            <span className="text-muted-foreground font-mono">9:41</span>
            <div className="flex gap-1 text-muted-foreground">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <Battery className="w-3 h-3" />
            </div>
          </div>

          {/* Screen Content */}
          <div className="bg-background px-4 py-6 space-y-4 rounded-b-2xl">
            {/* Header */}
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase font-mono tracking-wider">
                Event Map
              </p>
              <h4 className="text-lg font-bold text-accent text-glow">NEURAL-CLAW 2K26</h4>
            </div>

            {/* Mini Map */}
            <motion.div
              className="bg-card border border-accent/30 rounded-lg p-4 space-y-3"
              animate={{ boxShadow: ['0 0 0px rgba(0,243,255,0)', '0 0 20px rgba(0,243,255,0.2)', '0 0 0px rgba(0,243,255,0)'] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="flex gap-2 text-xs text-muted-foreground font-mono">
                <MapPin className="w-3 h-3 text-accent" />
                <span>SCANNING VENUE...</span>
              </div>

              {/* Simple map visualization */}
              <svg className="w-full h-32 bg-muted/30 rounded border border-accent/10" viewBox="0 0 200 100">
                {/* Grid background */}
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0,243,255,0.1)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="200" height="100" fill="url(#grid)" />

                {/* Booth nodes */}
                {[
                  { x: 30, y: 20, active: false },
                  { x: 100, y: 20, active: true },
                  { x: 170, y: 20, active: false },
                  { x: 30, y: 50, active: false },
                  { x: 100, y: 50, active: false },
                  { x: 170, y: 50, active: false },
                  { x: 30, y: 80, active: false },
                  { x: 100, y: 80, active: false },
                  { x: 170, y: 80, active: true },
                ].map((booth, i) => (
                  <motion.g key={i}>
                    <circle
                      cx={booth.x}
                      cy={booth.y}
                      r={booth.active ? 5 : 3}
                      fill={booth.active ? '#00f3ff' : '#1e293b'}
                      opacity={booth.active ? 1 : 0.5}
                    />
                    {booth.active && (
                      <motion.circle
                        cx={booth.x}
                        cy={booth.y}
                        r={5}
                        fill="none"
                        stroke="#00f3ff"
                        strokeWidth="1"
                        animate={{ r: [5, 15] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </motion.g>
                ))}

                {/* Legend text */}
                <text x="5" y="95" fontSize="6" fill="rgba(0,243,255,0.5)" fontFamily="monospace">
                  ● Active ○ Booth
                </text>
              </svg>

              <p className="text-xs text-muted-foreground">
                2 booths nearby • Directions available
              </p>
            </motion.div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2">
              <motion.button
                className="bg-accent/20 hover:bg-accent/30 border border-accent/30 rounded py-2 px-3 text-xs font-semibold text-accent transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Schedule
              </motion.button>
              <motion.button
                className="bg-secondary/20 hover:bg-secondary/30 border border-secondary/30 rounded py-2 px-3 text-xs font-semibold text-secondary transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Find Booths
              </motion.button>
            </div>

            {/* Ticket Preview */}
            <motion.div
              className="bg-card/50 border border-accent/20 rounded p-3 space-y-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-xs text-muted-foreground">YOUR PASS</p>
              <motion.div
                className="pulse-neon w-12 h-12 bg-white rounded flex items-center justify-center"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-black/50 to-black rounded"></div>
              </motion.div>
              <p className="text-xs text-foreground/60 font-mono">Tap to show at entry</p>
            </motion.div>

            {/* Navigation */}
            <div className="space-y-2 pt-2">
              <motion.button
                onClick={onBack}
                className="w-full bg-muted hover:bg-muted/80 rounded py-2 px-3 text-xs font-semibold text-foreground transition-colors flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ArrowLeft className="w-3 h-3" />
                Back to Desktop
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Desktop Info */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-sm text-muted-foreground">
          This mobile interface is optimized for on-device viewing. Save to your home screen for easy access at the venue.
        </p>
      </motion.div>
    </motion.div>
  )
}
