'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Zap, TrendingUp } from 'lucide-react'
import type { Booth } from '@/lib/mock-data'

interface BoothDetailsProps {
  booth: Booth
  onTrade: () => void
  onBack: () => void
}

export function BoothDetails({ booth, onTrade, onBack }: BoothDetailsProps) {
  const tierColors: Record<string, string> = {
    silver: 'from-gray-300 to-gray-400',
    gold: 'from-yellow-300 to-amber-400',
    platinum: 'from-blue-300 to-cyan-400',
  }

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <Button
        onClick={onBack}
        variant="ghost"
        className="gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Floor Plan
      </Button>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main booth card */}
        <div className="md:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="overflow-hidden border-accent/30 glassmorphism">
              {/* Header with gradient */}
              <div className={`bg-gradient-to-r ${tierColors[booth.size === 150 ? 'platinum' : 'gold']} h-40 relative overflow-hidden`}>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                />
                <div className="relative h-full flex items-end p-6">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground">
                      {booth.name}
                    </h2>
                    <p className="text-muted-foreground mt-1">{booth.id}</p>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-6">
                {/* Status and price */}
                <div className="flex items-center justify-between">
                  <Badge
                    variant={
                      booth.status === 'sold'
                        ? 'destructive'
                        : booth.status === 'reserved'
                        ? 'secondary'
                        : 'default'
                    }
                    className="text-lg px-3 py-1"
                  >
                    {booth.status.toUpperCase()}
                  </Badge>
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <p className="text-3xl font-bold text-accent text-glow">
                      ${booth.price.toLocaleString()}
                    </p>
                  </motion.div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground font-mono uppercase">
                    Booth Description
                  </p>
                  <p className="text-foreground leading-relaxed">
                    {booth.description}
                  </p>
                </div>

                {/* Specs grid */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-accent/20">
                  {[
                    { label: 'Location', value: `(${booth.x}, ${booth.y})` },
                    { label: 'Size', value: `${booth.size}sq ft` },
                    { label: 'Tier', value: 'Premium' },
                    { label: 'Available', value: booth.status === 'available' ? 'Yes' : 'No' },
                  ].map((spec, i) => (
                    <div key={i}>
                      <p className="text-xs text-muted-foreground font-mono uppercase">
                        {spec.label}
                      </p>
                      <p className="text-sm font-semibold text-foreground mt-1">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Sidebar actions */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          {booth.status === 'available' && (
            <>
              <Card className="p-4 border-accent/30 glassmorphism space-y-3">
                <p className="text-sm font-mono text-muted-foreground uppercase">
                  Quick Actions
                </p>
                <Button
                  onClick={onTrade}
                  className="w-full gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <Zap className="w-4 h-4" />
                  Reserve Booth
                </Button>
                <Button variant="outline" className="w-full">
                  Request Info
                </Button>
              </Card>
            </>
          )}

          {booth.status !== 'available' && (
            <Card className="p-4 border-accent/30 glassmorphism space-y-3">
              <p className="text-sm font-mono text-muted-foreground uppercase">
                Status
              </p>
              <div className="space-y-2">
                <p className="text-foreground text-sm">
                  This booth is currently <span className="font-bold">{booth.status}</span>.
                </p>
                <Button
                  variant="outline"
                  className="w-full gap-2"
                >
                  <TrendingUp className="w-4 h-4" />
                  View Trading Options
                </Button>
              </div>
            </Card>
          )}

          {/* Activity card */}
          <Card className="p-4 border-accent/30 glassmorphism space-y-3">
            <p className="text-sm font-mono text-muted-foreground uppercase">
              Activity
            </p>
            <div className="space-y-2 text-sm">
              <p className="text-foreground/70">
                <span className="font-semibold">0</span> views today
              </p>
              <p className="text-foreground/70">
                <span className="font-semibold">Recently</span> listed
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}
