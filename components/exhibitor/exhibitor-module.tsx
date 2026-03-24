'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { useOSState } from '@/hooks/useOSState'
import { FloorPlanMapper } from './floor-plan-mapper'
import { DynamicSpaceMarket } from './dynamic-space-market'
import { P2PTradingDashboard } from './p2p-trading-dashboard'

type ExhibitorView = 'market' | 'floorplan' | 'trading'

export function ExhibitorModule() {
  const [view, setView] = useState<ExhibitorView>('market')
  const { booths } = useOSState()

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="text-center space-y-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold text-foreground">
          <span className="text-accent text-glow">BOOTH MARKETPLACE</span>
        </h2>
        <p className="text-muted-foreground font-mono text-sm">
          INTERACTIVE FLOOR PLAN & P2P TRADING NETWORK
        </p>
      </motion.div>

      {/* View Tabs */}
      <motion.div
        className="flex gap-3 flex-wrap justify-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {[
          { id: 'market', label: 'Space Market' },
          { id: 'floorplan', label: 'Floor Plan' },
          { id: 'trading', label: 'P2P Trading' },
        ].map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setView(tab.id as ExhibitorView)}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
              view === tab.id
                ? 'bg-accent text-accent-foreground'
                : 'bg-card border border-accent/20 text-foreground hover:border-accent/50'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Content Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {view === 'market' && <DynamicSpaceMarket />}
          {view === 'floorplan' && <FloorPlanMapper />}
          {view === 'trading' && <P2PTradingDashboard />}
        </motion.div>
      </AnimatePresence>

      {/* Stats Footer */}
      <motion.div
        className="grid grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        {[
          {
            label: 'Available Booths',
            value: booths.filter((b) => b.status === 'available').length,
          },
          {
            label: 'Total Value',
            value: booths.reduce((sum, b) => sum + b.price, 0),
            format: true,
          },
          {
            label: 'Floor Status',
            value: 'ACTIVE',
          },
        ].map((stat, i) => (
          <Card
            key={i}
            className="p-4 border-accent/30 glassmorphism text-center"
          >
            <p className="text-xs text-muted-foreground font-mono mb-1">
              {stat.label}
            </p>
            <p className="text-2xl font-bold text-accent text-glow">
              {stat.format ? `$${(stat.value / 1000).toFixed(0)}K` : stat.value}
            </p>
          </Card>
        ))}
      </motion.div>
    </div>
  )
}
