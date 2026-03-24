'use client'

import { useState } from 'react'
import { useOSState } from '@/hooks/useOSState'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { TrendingUp, AlertCircle } from 'lucide-react'
import { calculateNetworkGasFee, formatCurrency, calculateP2PTradeTotal } from '@/lib/calculations'

export function P2PTradingDashboard() {
  const { transactions, addTransaction, booths } = useOSState()
  const [selectedBooth, setSelectedBooth] = useState<string | null>(null)

  const availableBooths = booths.filter((b) => b.status === 'available')
  const selectedBoothData = selectedBooth ? booths.find((b) => b.id === selectedBooth) : null

  const handleInitiateTrade = () => {
    if (!selectedBoothData) return

    const gasFee = calculateNetworkGasFee(selectedBoothData.price)
    addTransaction({
      id: `txn-${Date.now()}`,
      type: 'p2p_trade',
      amount: selectedBoothData.price,
      timestamp: new Date(),
      description: `P2P Secondary Booth Trade - ${selectedBoothData.name} (5% gas: ${formatCurrency(gasFee)})`,
    })

    setSelectedBooth(null)
  }

  const p2pTransactions = transactions.filter((t) => t.type === 'p2p_trade')

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-foreground">
          Secondary <span className="text-accent">Booth Trading</span>
        </h3>
        <p className="text-muted-foreground">P2P marketplace with 5% network gas fee</p>
      </div>

      {/* Trading Panel */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {/* Initiate Trade */}
        <motion.div
          className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-4"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h4 className="font-bold text-foreground text-lg">Initiate Trade</h4>

          <div className="space-y-3">
            <label className="text-sm text-muted-foreground">Select Available Booth</label>
            <select
              value={selectedBooth || ''}
              onChange={(e) => setSelectedBooth(e.target.value || null)}
              className="w-full bg-card border border-accent/20 rounded px-3 py-2 text-foreground text-sm"
            >
              <option value="">Choose a booth...</option>
              {availableBooths.map((booth) => (
                <option key={booth.id} value={booth.id}>
                  {booth.name} - {formatCurrency(booth.price)}
                </option>
              ))}
            </select>
          </div>

          {selectedBoothData && (
            <motion.div
              className="bg-accent/10 border border-accent/30 rounded p-4 space-y-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Booth Price</p>
                <p className="text-2xl font-bold text-accent text-glow">
                  {formatCurrency(selectedBoothData.price)}
                </p>
              </div>

              <div className="border-t border-accent/20 pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Network Gas Fee (5%)</span>
                  <span className="font-semibold text-foreground">
                    {formatCurrency(calculateNetworkGasFee(selectedBoothData.price))}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-2 border-t border-accent/20">
                  <span className="text-foreground">Total</span>
                  <span className="text-accent">
                    {formatCurrency(calculateP2PTradeTotal(selectedBoothData.price))}
                  </span>
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={handleInitiateTrade}
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
                >
                  <TrendingUp className="w-4 h-4" />
                  Execute P2P Trade
                </Button>
              </motion.div>
            </motion.div>
          )}
        </motion.div>

        {/* Trade Stats */}
        <motion.div
          className="glassmorphism border border-accent/20 rounded-lg p-6 space-y-4"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h4 className="font-bold text-foreground text-lg">Trading Network Stats</h4>

          <div className="space-y-4">
            {[
              {
                label: 'Total P2P Trades',
                value: p2pTransactions.length,
              },
              {
                label: 'Network Gas Collected',
                value: formatCurrency(
                  p2pTransactions.reduce(
                    (sum, t) => sum + calculateNetworkGasFee(t.amount),
                    0
                  )
                ),
              },
              {
                label: 'Liquidity Pool',
                value: formatCurrency(
                  availableBooths.reduce((sum, b) => sum + b.price, 0)
                ),
              },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="bg-card/50 border border-accent/10 rounded p-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-lg font-bold text-accent">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-orange-500/10 border border-orange-500/30 rounded p-3 flex gap-2">
            <AlertCircle className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-orange-400/80">
              Each P2P trade incurs a 5% network gas fee to support the trading network infrastructure.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Trade History */}
      {p2pTransactions.length > 0 && (
        <motion.div
          className="glassmorphism border border-accent/20 rounded-lg p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h4 className="font-bold text-foreground text-lg mb-4">Recent P2P Trades</h4>

          <div className="space-y-3">
            {p2pTransactions.slice(-5).reverse().map((transaction) => (
              <motion.div
                key={transaction.id}
                className="bg-card/50 border border-accent/10 rounded p-3 flex items-center justify-between"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground">{transaction.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {transaction.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                <span className="text-accent font-bold">{formatCurrency(transaction.amount)}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
