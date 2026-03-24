'use client'

import { motion } from 'framer-motion'
import { Code2 } from 'lucide-react'

export function MainNav() {
  return (
    <motion.nav
      className="glassmorphism fixed top-0 left-0 right-0 z-50 border-b border-accent/20"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent to-secondary rounded-lg blur-xl opacity-50"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="relative bg-card p-2 rounded-lg border border-accent/30">
              <Code2 className="w-6 h-6 text-accent" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-accent text-glow">NEURAL-CLAW</h1>
            <p className="text-xs text-muted-foreground">2K26 Event OS</p>
          </div>
        </div>

        <motion.div
          className="text-sm font-mono text-accent/60"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ▌ SYSTEM ACTIVE ▌
        </motion.div>
      </div>
    </motion.nav>
  )
}
