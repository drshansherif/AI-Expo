'use client'

import { ticketTiers } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Check, Zap } from 'lucide-react'
import { useOSState } from '@/hooks/useOSState'

interface TicketTiersProps {
  onSelectTier: () => void
}

export function TicketTiers({ onSelectTier }: TicketTiersProps) {
  const { setCart } = useOSState()

  const handleSelectTier = (tierId: string, price: number) => {
    setCart({ tier: tierId, quantity: 1 })
    onSelectTier()
  }

  return (
    <div className="space-y-8">
      <motion.div
        className="text-center space-y-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-3xl font-bold text-foreground">
          Choose Your <span className="text-accent text-glow">Pass Level</span>
        </h3>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Select the perfect ticket tier for your event experience. All passes include full expo floor access and networking opportunities.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ticketTiers.map((tier, index) => (
          <motion.div
            key={tier.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group h-full"
          >
            <div className="relative h-full rounded-lg glassmorphism border border-accent/20 p-6 hover:border-accent/50 transition-all overflow-hidden">
              {/* Background glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
              />

              <div className="relative z-10 space-y-6">
                {/* Header */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xl font-bold text-foreground">{tier.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">Premium access</p>
                    </div>
                    {index === 1 && (
                      <motion.div
                        className="flex items-center gap-1 bg-accent/20 text-accent px-2 py-1 rounded-full text-xs font-semibold"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Zap className="w-3 h-3" />
                        POPULAR
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Price */}
                <motion.div className="pt-2 pb-4 border-b border-accent/20">
                  <span className="text-4xl font-bold text-accent text-glow">${tier.price}</span>
                  <p className="text-sm text-muted-foreground mt-1">One-time access</p>
                </motion.div>

                {/* Features */}
                <ul className="space-y-3">
                  {tier.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                    >
                      <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.div
                  className="pt-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={() => handleSelectTier(tier.id, tier.price)}
                    className={`w-full ${
                      index === 1
                        ? 'bg-accent hover:bg-accent/90 text-accent-foreground'
                        : 'bg-card hover:bg-muted border border-accent/30 text-foreground'
                    }`}
                    variant={index === 1 ? 'default' : 'outline'}
                  >
                    Get {tier.name} Pass
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
