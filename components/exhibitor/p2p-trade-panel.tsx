'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useOSState } from '@/hooks/useOSState'
import { calculateNetworkGasFee, formatCurrency } from '@/lib/calculations'
import { ArrowRight, Zap, AlertCircle } from 'lucide-react'
import type { Booth } from '@/lib/mock-data'

interface P2PTradePanelProps {
  booth: Booth
  onBack: () => void
}

export function P2PTradePanel({ booth, onBack }: P2PTradePanelProps) {
  const { booths, addTransaction } = useOSState()
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)

  const availableBooths = booths.filter(
    (b) => b.id !== booth.id && b.status !== 'sold'
  )

  const targetBooth = availableBooths.find((b) => b.id === selectedTarget)
  const gasFee = selectedTarget ? calculateNetworkGasFee(booth.price) : 0
  const totalValue = selectedTarget ? booth.price + gasFee : 0

  const handleTrade = () => {
    if (!selectedTarget) return

    // Add transaction
    addTransaction({
      id: `trade-${Date.now()}`,
      type: 'p2p_trade',
      amount: totalValue,
      timestamp: new Date(),
      description: `P2P Trade: ${booth.name} → ${targetBooth?.name} (5% gas: ${formatCurrency(gasFee)})`,
    })

    setShowConfirm(false)
    setSelectedTarget(null)
    onBack()
  }

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center space-y-2">
        <h3 className="text-3xl font-bold text-foreground">
          <span className="text-accent text-glow">P2P TRADING</span>
        </h3>
        <p className="text-muted-foreground font-mono text-sm">
          PEER-TO-PEER BOOTH EXCHANGE NETWORK
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Source Booth */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 border-accent/30 glassmorphism space-y-4">
            <p className="text-sm font-mono text-muted-foreground uppercase">
              From (Your Booth)
            </p>
            <div className="space-y-2">
              <h4 className="text-2xl font-bold text-foreground">{booth.name}</h4>
              <p className="text-sm text-muted-foreground">{booth.id}</p>
            </div>
            <div className="pt-4 border-t border-accent/20">
              <p className="text-xs text-muted-foreground mb-1">Value</p>
              <p className="text-3xl font-bold text-accent text-glow">
                {formatCurrency(booth.price)}
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Target Booth Selection */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 border-accent/30 glassmorphism space-y-4">
            <p className="text-sm font-mono text-muted-foreground uppercase">
              To (Target Booth)
            </p>
            {selectedTarget ? (
              <div className="space-y-3">
                <h4 className="text-2xl font-bold text-foreground">
                  {targetBooth?.name}
                </h4>
                <p className="text-sm text-muted-foreground">{targetBooth?.id}</p>
                <Button
                  onClick={() => setSelectedTarget(null)}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  Change Selection
                </Button>
              </div>
            ) : (
              <p className="text-muted-foreground italic">
                Select a booth to trade with
              </p>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Available Booths Grid */}
      {!selectedTarget && (
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h4 className="text-lg font-bold text-foreground">
            Available Booths for Trade
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {availableBooths.map((b, i) => (
              <motion.button
                key={b.id}
                onClick={() => setSelectedTarget(b.id)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="text-left"
              >
                <Card className="p-4 border-accent/30 glassmorphism hover:border-accent/70 transition-all cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <p className="font-semibold text-foreground">{b.name}</p>
                      <p className="text-sm text-muted-foreground">{b.id}</p>
                      <p className="text-sm font-bold text-accent">
                        {formatCurrency(b.price)}
                      </p>
                    </div>
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Zap className="w-5 h-5 text-accent" />
                    </motion.div>
                  </div>
                </Card>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Trade Summary */}
      {selectedTarget && (
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 border-accent/30 glassmorphism space-y-4">
            <h4 className="text-lg font-bold text-foreground">Trade Summary</h4>

            {/* Flow diagram */}
            <div className="flex items-center gap-2 justify-between py-4">
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">FROM</p>
                <p className="font-semibold text-foreground">{booth.name}</p>
              </div>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowRight className="w-6 h-6 text-accent" />
              </motion.div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">TO</p>
                <p className="font-semibold text-foreground">
                  {targetBooth?.name}
                </p>
              </div>
            </div>

            {/* Pricing breakdown */}
            <div className="space-y-2 pt-4 border-t border-accent/20">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Booth Value</span>
                <span className="font-semibold text-foreground">
                  {formatCurrency(booth.price)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network Gas Fee (5%)</span>
                <span className="font-semibold text-yellow-400">
                  {formatCurrency(gasFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-accent/20">
                <span className="font-bold text-foreground">Total Cost</span>
                <span className="text-2xl font-bold text-accent text-glow">
                  {formatCurrency(totalValue)}
                </span>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 flex gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-400/80">
                P2P trades are immediate and irreversible. Verify details before confirming.
              </p>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Button
                onClick={() => setShowConfirm(true)}
                className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Zap className="w-4 h-4" />
                Confirm Trade
              </Button>
              <Button
                onClick={() => setSelectedTarget(null)}
                variant="outline"
              >
                Cancel
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Confirmation Dialog */}
      {showConfirm && (
        <motion.div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowConfirm(false)}
        >
          <motion.div
            className="bg-card border border-accent/30 rounded-lg p-6 max-w-md"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-foreground mb-4">
              Confirm Trade?
            </h3>
            <p className="text-muted-foreground mb-6">
              You are about to trade {booth.name} for {targetBooth?.name}. This action is irreversible.
            </p>
            <div className="space-y-3">
              <Button
                onClick={handleTrade}
                className="w-full gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Zap className="w-4 h-4" />
                Confirm Trade
              </Button>
              <Button
                onClick={() => setShowConfirm(false)}
                variant="outline"
                className="w-full"
              >
                Cancel
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}

      <Button
        onClick={onBack}
        variant="outline"
        className="w-full"
      >
        Back to Booth Details
      </Button>
    </motion.div>
  )
}
