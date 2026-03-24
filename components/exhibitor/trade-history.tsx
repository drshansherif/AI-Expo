'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useOSState } from '@/hooks/useOSState'
import { formatCurrency } from '@/lib/calculations'
import { TrendingUp, Check, Clock } from 'lucide-react'

export function TradeHistory() {
  const { transactions } = useOSState()

  // Filter P2P trades
  const p2pTrades = transactions.filter((t) => t.type === 'p2p_trade')

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <Check className="w-4 h-4 text-green-400" />
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-400" />
      default:
        return null
    }
  }

  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
    >
      <div className="flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-accent" />
        <h4 className="text-lg font-bold text-foreground">Recent Trades</h4>
      </div>

      {p2pTrades.length === 0 ? (
        <Card className="p-6 border-accent/30 glassmorphism text-center">
          <p className="text-muted-foreground">No trades yet</p>
        </Card>
      ) : (
        <div className="space-y-2">
          {p2pTrades.map((trade, i) => (
            <motion.div
              key={trade.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="p-4 border-accent/30 glassmorphism">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="font-semibold text-foreground text-sm">
                      {trade.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {trade.timestamp.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="font-bold text-accent text-glow">
                      {formatCurrency(trade.amount)}
                    </p>
                    <Badge
                      variant={
                        trade.type === 'p2p_trade' ? 'secondary' : 'outline'
                      }
                      className="text-xs"
                    >
                      {trade.type.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}
