'use client'

import { useOSState } from '@/hooks/useOSState'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { MapPin, DollarSign, Zap } from 'lucide-react'
import { formatCurrency } from '@/lib/calculations'

export function DynamicSpaceMarket() {
  const { booths, updateBoothStatus } = useOSState()

  const handleBookBooth = (boothId: string) => {
    updateBoothStatus(boothId, 'reserved')
  }

  const availableBooths = booths.filter((b) => b.status === 'available')
  const reservedBooths = booths.filter((b) => b.status === 'reserved')
  const soldBooths = booths.filter((b) => b.status === 'sold')

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Stats Cards */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {[
          {
            label: 'Available Spaces',
            value: availableBooths.length,
            color: 'text-green-400',
          },
          {
            label: 'Reserved',
            value: reservedBooths.length,
            color: 'text-orange-400',
          },
          {
            label: 'Sold Out',
            value: soldBooths.length,
            color: 'text-red-400',
          },
        ].map((stat, i) => (
          <motion.div
            key={i}
            className="glassmorphism border border-accent/20 rounded-lg p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 + i * 0.1 }}
          >
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Available Booths */}
      {availableBooths.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">Available Spaces</h3>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {availableBooths.map((booth, index) => (
              <motion.div
                key={booth.id}
                className="glassmorphism border border-accent/20 rounded-lg p-6 hover:border-accent/50 transition-all"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-foreground text-lg">{booth.name}</h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3" />
                        Booth {booth.id.split('-')[1]}
                      </p>
                    </div>
                    <motion.div
                      className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      AVAILABLE
                    </motion.div>
                  </div>

                  <div className="border-t border-accent/20 pt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        Price
                      </span>
                      <span className="font-bold text-accent text-lg">{formatCurrency(booth.price)}</span>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      onClick={() => handleBookBooth(booth.id)}
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
                    >
                      <Zap className="w-4 h-4" />
                      Reserve Now
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}

      {/* Reserved Booths */}
      {reservedBooths.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">Reserved Spaces</h3>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {reservedBooths.map((booth) => (
              <div
                key={booth.id}
                className="glassmorphism border border-orange-500/30 rounded-lg p-6 opacity-75"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h4 className="font-bold text-foreground">{booth.name}</h4>
                    <span className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs">
                      RESERVED
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{formatCurrency(booth.price)}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      )}

      {/* Sold Booths */}
      {soldBooths.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">Sold Out</h3>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {soldBooths.map((booth) => (
              <div
                key={booth.id}
                className="glassmorphism border border-red-500/30 rounded-lg p-6 opacity-50"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h4 className="font-bold text-foreground">{booth.name}</h4>
                    <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs">
                      SOLD
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{formatCurrency(booth.price)}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      )}
    </motion.div>
  )
}
