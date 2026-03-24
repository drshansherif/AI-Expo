'use client'

import { useOSState } from '@/hooks/useOSState'
import { motion } from 'framer-motion'
import { sponsorTiers, type Sponsor } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/calculations'
import { CheckCircle, Clock, AlertCircle } from 'lucide-react'

export function SponsorManagement() {
  const { sponsors } = useOSState()

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case 'approved':
        return <Clock className="w-4 h-4 text-blue-400" />
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-orange-400" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'approved':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'pending':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-foreground">
          Sponsor <span className="text-accent">Management</span>
        </h3>
        <p className="text-muted-foreground">Monitor and manage sponsorship tiers and commitments</p>
      </div>

      {/* Sponsor Tier Overview */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {sponsorTiers.map((tier, i) => {
          const tierSponsors = sponsors.filter((s) => s.tier === tier.id)
          const totalAmount = tierSponsors.reduce((sum, s) => sum + s.amount, 0)

          return (
            <motion.div
              key={tier.id}
              className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.1 }}
            >
              <div className="space-y-2">
                <h4 className="font-bold text-foreground text-lg">{tier.name}</h4>
                <p className="text-accent font-bold text-2xl">{formatCurrency(tier.amount)}</p>
              </div>

              <div className="border-t border-accent/20 pt-4 space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Count</span>
                  <span className="font-semibold text-foreground">{tierSponsors.length}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Total Raised</span>
                  <span className="font-semibold text-foreground">{formatCurrency(totalAmount)}</span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Sponsors List */}
      <motion.div
        className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h4 className="font-bold text-foreground text-lg">Current Sponsors</h4>

        <div className="space-y-3">
          {sponsors.map((sponsor, index) => {
            const tierData = sponsorTiers.find((t) => t.id === sponsor.tier)

            return (
              <motion.div
                key={sponsor.id}
                className="bg-card/50 border border-accent/10 rounded-lg p-4 space-y-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + index * 0.05 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h5 className="font-semibold text-foreground">{sponsor.company}</h5>
                    <p className="text-sm text-muted-foreground mt-1">
                      {tierData?.name} Tier
                    </p>
                  </div>

                  <motion.div
                    className={`px-3 py-1 rounded-full border text-xs font-semibold flex items-center gap-1 ${getStatusColor(
                      sponsor.status
                    )}`}
                    whileHover={{ scale: 1.05 }}
                  >
                    {getStatusIcon(sponsor.status)}
                    {sponsor.status.charAt(0).toUpperCase() + sponsor.status.slice(1)}
                  </motion.div>
                </div>

                <div className="bg-muted/30 rounded p-3 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Commitment</span>
                  <span className="font-bold text-accent">{formatCurrency(sponsor.amount)}</span>
                </div>

                {sponsor.status === 'pending' && (
                  <motion.div className="flex gap-2 pt-2">
                    <button className="flex-1 text-sm px-3 py-2 rounded bg-green-500/20 hover:bg-green-500/30 text-green-400 font-semibold transition-colors">
                      Approve
                    </button>
                    <button className="flex-1 text-sm px-3 py-2 rounded bg-red-500/20 hover:bg-red-500/30 text-red-400 font-semibold transition-colors">
                      Reject
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Sponsor Benefits Guide */}
      <motion.div
        className="glassmorphism border border-accent/20 rounded-lg p-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h4 className="font-bold text-foreground mb-4">Sponsorship Tiers & Benefits</h4>

        <div className="space-y-4">
          {sponsorTiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              className="border border-accent/10 rounded p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 + i * 0.1 }}
            >
              <div className="flex items-start justify-between mb-3">
                <h5 className="font-semibold text-foreground">{tier.name} - {formatCurrency(tier.amount)}</h5>
              </div>

              <ul className="space-y-2">
                {tier.benefits.map((benefit) => (
                  <li key={benefit} className="text-sm text-foreground/80 flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
