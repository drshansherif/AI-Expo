'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Users, CheckCircle, Clock } from 'lucide-react'
import { useState } from 'react'

interface AdminUser {
  id: string
  name: string
  role: 'owner' | 'manager' | 'analyst'
  status: boolean
  lastActive: string
}

const mockAdmins: AdminUser[] = [
  {
    id: 'admin-1',
    name: 'Alex Chen',
    role: 'owner',
    status: true,
    lastActive: '2 minutes ago',
  },
  {
    id: 'admin-2',
    name: 'Jordan Smith',
    role: 'manager',
    status: true,
    lastActive: '15 minutes ago',
  },
  {
    id: 'admin-3',
    name: 'Casey Rodriguez',
    role: 'analyst',
    status: false,
    lastActive: '2 hours ago',
  },
]

export function AdminUsers() {
  const [approvals, setApprovals] = useState<AdminUser[]>(mockAdmins)
  const [pendingApprovals, setPendingApprovals] = useState([
    {
      id: 'pending-1',
      name: 'New Sponsor: TechFlow Inc',
      amount: 150000,
      type: 'sponsor',
      timestamp: '5 minutes ago',
    },
    {
      id: 'pending-2',
      name: 'Booth Trade: Neural Core ↔ Synapse Labs',
      amount: 25000,
      type: 'trade',
      timestamp: '12 minutes ago',
    },
    {
      id: 'pending-3',
      name: 'Refund Request: Explorer Ticket',
      amount: 199,
      type: 'refund',
      timestamp: '28 minutes ago',
    },
  ])

  const handleApprove = (id: string) => {
    setPendingApprovals((prev) => prev.filter((a) => a.id !== id))
  }

  const handleReject = (id: string) => {
    setPendingApprovals((prev) => prev.filter((a) => a.id !== id))
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'owner':
        return 'bg-red-500/20 text-red-400 border-red-500/30'
      case 'manager':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'analyst':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Pending Approvals */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Clock className="w-5 h-5 text-yellow-400" />
          Pending Approvals ({pendingApprovals.length})
        </h3>

        <div className="space-y-3">
          {pendingApprovals.length === 0 ? (
            <Card className="p-6 border-accent/30 glassmorphism text-center">
              <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-muted-foreground">All approvals processed</p>
            </Card>
          ) : (
            pendingApprovals.map((approval, i) => (
              <motion.div
                key={approval.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <Card className="p-4 border-yellow-500/30 glassmorphism space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary" className="capitalize">
                          {approval.type}
                        </Badge>
                        <p className="text-xs text-muted-foreground">
                          {approval.timestamp}
                        </p>
                      </div>
                      <p className="font-semibold text-foreground">
                        {approval.name}
                      </p>
                      <p className="text-sm text-accent font-bold mt-1">
                        ${approval.amount.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleApprove(approval.id)}
                        className="gap-2 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/50"
                        variant="outline"
                        size="sm"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </Button>
                      <Button
                        onClick={() => handleReject(approval.id)}
                        variant="outline"
                        size="sm"
                        className="text-red-400 border-red-500/50 hover:bg-red-500/10"
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      {/* Admin Team */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Users className="w-5 h-5 text-accent" />
          Admin Team
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {approvals.map((admin, i) => (
            <motion.div
              key={admin.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <Card className="p-6 border-accent/30 glassmorphism space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-foreground">
                      {admin.name}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {admin.id}
                    </p>
                  </div>
                  <div
                    className={`w-3 h-3 rounded-full ${
                      admin.status ? 'bg-green-400' : 'bg-gray-400'
                    } animate-pulse`}
                  />
                </div>

                {/* Role Badge */}
                <div>
                  <Badge className={`${getRoleColor(admin.role)} capitalize`}>
                    {admin.role}
                  </Badge>
                </div>

                {/* Activity */}
                <div className="pt-4 border-t border-accent/20 space-y-2">
                  <p className="text-xs text-muted-foreground font-mono uppercase">
                    Last Active
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {admin.lastActive}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Status: {admin.status ? 'ONLINE' : 'OFFLINE'}
                  </p>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs"
                  >
                    View Activity
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs"
                  >
                    Permissions
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Multi-Sig Info */}
      <motion.div
        className="glassmorphism border border-accent/30 rounded-lg p-6 space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <h3 className="font-bold text-foreground">Multi-Signature Approval</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          High-value transactions require approval from multiple administrators.
          All pending items above require at least 2 of 3 signatures to proceed.
        </p>
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 space-y-2">
          <p className="text-sm text-foreground font-semibold">
            Current Signature Status
          </p>
          <div className="space-y-1">
            {approvals.map((admin, i) => (
              <div
                key={admin.id}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    i < 2 ? 'bg-green-400' : 'bg-gray-500'
                  }`}
                />
                {admin.name} {i < 2 ? '✓ Approved' : '⏳ Pending'}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
