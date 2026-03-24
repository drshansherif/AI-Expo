'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FinancialDashboard } from './financial-dashboard'
import { SponsorManagement } from './sponsor-management'
import { MultiSigAuthorization } from './multi-sig-authorization'
import { BarChart3, Users, Lock } from 'lucide-react'

type AdminView = 'financial' | 'sponsors' | 'approvals'

export function AdminModule() {
  const [view, setView] = useState<AdminView>('financial')

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">
          <span className="text-accent text-glow">COMMAND CENTER</span>
        </h2>
        <p className="text-muted-foreground font-mono text-sm">
          FINANCIAL ANALYTICS & EVENT OPERATIONS
        </p>
      </div>

      {/* View Tabs */}
      <motion.div
        className="flex gap-3 flex-wrap justify-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {[
          { id: 'financial', label: 'Financial Dashboard', icon: BarChart3 },
          { id: 'sponsors', label: 'Sponsor Management', icon: Users },
          { id: 'approvals', label: 'Multi-Sig Approvals', icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon
          return (
            <motion.button
              key={tab.id}
              onClick={() => setView(tab.id as AdminView)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${
                view === tab.id
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-card border border-accent/20 text-foreground hover:border-accent/50'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </motion.button>
          )
        })}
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
          {view === 'financial' && <FinancialDashboard />}
          {view === 'sponsors' && <SponsorManagement />}
          {view === 'approvals' && <MultiSigAuthorization />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
