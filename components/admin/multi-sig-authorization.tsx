'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Lock, Shield, CheckCircle, Clock } from 'lucide-react'

interface PendingApproval {
  id: string
  type: string
  amount: number
  description: string
  approvals: number
  requiredApprovals: number
  status: 'pending' | 'approved'
  timestamp: Date
}

const mockPendingApprovals: PendingApproval[] = [
  {
    id: 'auth-001',
    type: 'High-Value Sponsorship Payout',
    amount: 150000,
    description: 'TechCorp Inc - Titanium Tier Sponsorship Transfer',
    approvals: 1,
    requiredApprovals: 3,
    status: 'pending',
    timestamp: new Date(Date.now() - 3600000),
  },
  {
    id: 'auth-002',
    type: 'Protocol Adjustment',
    amount: 0,
    description: 'Update booth allocation parameters',
    approvals: 2,
    requiredApprovals: 3,
    status: 'pending',
    timestamp: new Date(Date.now() - 7200000),
  },
  {
    id: 'auth-003',
    type: 'Large Payout',
    amount: 65000,
    description: 'CloudNine Systems - Cobalt Tier Settlement',
    approvals: 3,
    requiredApprovals: 3,
    status: 'approved',
    timestamp: new Date(Date.now() - 86400000),
  },
]

const signatories = [
  { id: 'sig-1', name: 'Alice Chen', role: 'Finance Lead', icon: '🔐' },
  { id: 'sig-2', name: 'Bob Martinez', role: 'Event Director', icon: '⚙️' },
  { id: 'sig-3', name: 'Carol Singh', role: 'Operations', icon: '🛡️' },
]

export function MultiSigAuthorization() {
  const [approvalDetails, setApprovalDetails] = useState<PendingApproval | null>(null)

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-foreground">
          Multi-Signature <span className="text-accent">Authorization</span>
        </h3>
        <p className="text-muted-foreground">Manage high-value transactions requiring multiple approvals</p>
      </div>

      {/* Active Signatories */}
      <motion.div
        className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h4 className="font-bold text-foreground flex items-center gap-2">
          <Shield className="w-5 h-5 text-accent" />
          Authorized Signatories (3-of-3)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {signatories.map((sig, i) => (
            <motion.div
              key={sig.id}
              className="bg-card/50 border border-accent/10 rounded p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.1 }}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{sig.icon}</span>
                <div className="space-y-1">
                  <h5 className="font-semibold text-foreground">{sig.name}</h5>
                  <p className="text-xs text-muted-foreground">{sig.role}</p>
                  <motion.div
                    className="flex items-center gap-1 text-xs text-green-400 mt-2"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    ACTIVE
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-sm text-muted-foreground border-t border-accent/20 pt-4">
          All transactions exceeding $50,000 require approval from a majority of signatories (3 of 3) to execute.
        </p>
      </motion.div>

      {/* Pending Approvals */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h4 className="font-bold text-foreground flex items-center gap-2">
          <Clock className="w-5 h-5 text-orange-400" />
          Pending Authorizations ({mockPendingApprovals.filter((a) => a.status === 'pending').length})
        </h4>

        <div className="space-y-4">
          {mockPendingApprovals.map((approval, index) => (
            <motion.div
              key={approval.id}
              className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + index * 0.1 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <h5 className="font-bold text-foreground">{approval.type}</h5>
                  <p className="text-sm text-muted-foreground">{approval.description}</p>
                  {approval.amount > 0 && (
                    <p className="text-accent font-bold text-lg">
                      ${(approval.amount / 1000).toFixed(0)}K
                    </p>
                  )}
                </div>

                <motion.div
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    approval.status === 'pending'
                      ? 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                      : 'bg-green-500/20 text-green-400 border-green-500/30'
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  {approval.status === 'pending' ? 'PENDING' : 'APPROVED'}
                </motion.div>
              </div>

              {/* Approval Progress */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Approvals</span>
                  <span className="font-semibold text-foreground">
                    {approval.approvals}/{approval.requiredApprovals}
                  </span>
                </div>

                <motion.div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-accent to-secondary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(approval.approvals / approval.requiredApprovals) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  />
                </motion.div>

                {/* Signer Status */}
                <div className="grid grid-cols-3 gap-2">
                  {signatories.map((sig, i) => {
                    const isApproved = i < approval.approvals

                    return (
                      <motion.div
                        key={sig.id}
                        className={`text-center py-2 px-3 rounded border text-xs font-semibold ${
                          isApproved
                            ? 'bg-green-500/20 text-green-400 border-green-500/30'
                            : 'bg-muted border-accent/20 text-muted-foreground'
                        }`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                      >
                        <div className="flex items-center justify-center gap-1 mb-1">
                          {isApproved ? (
                            <CheckCircle className="w-3 h-3" />
                          ) : (
                            <Lock className="w-3 h-3" />
                          )}
                        </div>
                        <span className="line-clamp-1">{sig.name.split(' ')[0]}</span>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              {approval.status === 'pending' && (
                <motion.div className="flex gap-3 pt-4 border-t border-accent/20">
                  <Button className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30">
                    Sign & Approve
                  </Button>
                  <Button variant="outline" className="flex-1">
                    View Details
                  </Button>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Authorization Info */}
      <motion.div
        className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <h4 className="font-bold text-foreground flex items-center gap-2">
          <Shield className="w-5 h-5 text-accent" />
          Authorization Policy
        </h4>

        <ul className="space-y-2 text-sm text-foreground/80">
          <li className="flex gap-2">
            <span className="text-accent">•</span>
            <span>Transactions &lt; $10,000: Single approval required</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">•</span>
            <span>Transactions $10k - $50k: 2 of 3 approvals required</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">•</span>
            <span>Transactions &gt; $50,000: All 3 signatories required</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">•</span>
            <span>All approvals must be completed within 72 hours</span>
          </li>
        </ul>
      </motion.div>
    </motion.div>
  )
}
