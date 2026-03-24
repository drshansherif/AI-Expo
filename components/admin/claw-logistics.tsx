'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useOSState } from '@/hooks/useOSState'
import { Activity, CheckCircle, AlertCircle, Zap } from 'lucide-react'

export function ClawLogistics() {
  const { transactions, booths, attendees } = useOSState()

  const activeTransactions = transactions.slice(-10)
  const boothActivity = booths.map((booth) => ({
    ...booth,
    lastActivity: new Date(Date.now() - Math.random() * 86400000),
  }))

  const systemStats = [
    { label: 'Floor Activity', value: `${Math.floor(Math.random() * 100 + 50)}%`, status: 'active' },
    { label: 'Network Health', value: '99.8%', status: 'healthy' },
    { label: 'Peak Bandwidth', value: '2.4GB/s', status: 'active' },
    { label: 'Latency', value: '12ms', status: 'optimal' },
  ]

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* System Status */}
      <motion.div
        className="glassmorphism border border-accent/30 rounded-lg p-6 space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Activity className="w-5 h-5 text-accent" />
          </motion.div>
          <h3 className="font-bold text-foreground">System Status</h3>
          <Badge className="ml-auto">LIVE</Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {systemStats.map((stat, i) => (
            <motion.div
              key={i}
              className="glassmorphism border border-accent/20 rounded-lg p-3 space-y-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
            >
              <p className="text-xs text-muted-foreground font-mono">{stat.label}</p>
              <p className="text-lg font-bold text-accent text-glow">{stat.value}</p>
              <p className="text-xs text-green-400">✓ {stat.status}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Transactions */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="font-bold text-foreground text-lg flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent" />
          Transaction Feed
        </h3>

        <Card className="border-accent/30 glassmorphism overflow-hidden">
          <div className="max-h-96 overflow-y-auto">
            <div className="space-y-0 divide-y divide-accent/10">
              {activeTransactions.map((txn, i) => (
                <motion.div
                  key={txn.id}
                  className="p-4 hover:bg-accent/5 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.05 }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <p className="font-mono text-xs text-muted-foreground truncate">
                          {txn.id}
                        </p>
                      </div>
                      <p className="text-sm text-foreground truncate">
                        {txn.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {txn.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-accent text-glow">
                        ${(txn.amount / 1000).toFixed(1)}K
                      </p>
                      <Badge
                        variant="outline"
                        className="text-xs mt-1"
                      >
                        {txn.type.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Booth Monitoring */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="font-bold text-foreground text-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-accent" />
          Booth Monitor
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {boothActivity.map((booth, i) => (
            <motion.div
              key={booth.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + i * 0.05 }}
            >
              <Card className="p-4 border-accent/30 glassmorphism space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{booth.name}</p>
                    <p className="text-xs text-muted-foreground">{booth.id}</p>
                  </div>
                  <Badge
                    variant={
                      booth.status === 'sold'
                        ? 'destructive'
                        : booth.status === 'reserved'
                        ? 'secondary'
                        : 'default'
                    }
                    className="capitalize"
                  >
                    {booth.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Value</span>
                  <span className="font-bold text-accent">
                    ${booth.price.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Last activity: {booth.lastActivity.toLocaleTimeString()}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Performance Metrics */}
      <motion.div
        className="glassmorphism border border-accent/30 rounded-lg p-6 space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h3 className="font-bold text-foreground">Event Metrics</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: 'Total Attendees', value: attendees.length },
            { label: 'Booth Occupancy', value: `${Math.round((booths.filter(b => b.status !== 'available').length / booths.length) * 100)}%` },
            { label: 'Avg Transaction', value: '$8.5K' },
            { label: 'System Uptime', value: '100%' },
            { label: 'Processing Speed', value: '< 50ms' },
            { label: 'Error Rate', value: '0.00%' },
          ].map((metric, i) => (
            <div key={i} className="space-y-1">
              <p className="text-xs text-muted-foreground font-mono uppercase">
                {metric.label}
              </p>
              <p className="text-xl font-bold text-accent text-glow">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
