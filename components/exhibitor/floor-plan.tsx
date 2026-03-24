'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useOSState } from '@/hooks/useOSState'
import { Badge } from '@/components/ui/badge'

interface FloorPlanProps {
  onSelectBooth: (boothId: string) => void
}

export function FloorPlan({ onSelectBooth }: FloorPlanProps) {
  const { booths } = useOSState()

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sold':
        return 'bg-red-500/20 border-red-500/50 text-red-400'
      case 'reserved':
        return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400'
      case 'available':
        return 'bg-green-500/20 border-green-500/50 text-green-400'
      default:
        return 'bg-gray-500/20 border-gray-500/50 text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      {/* Floor Plan SVG */}
      <motion.div
        className="glassmorphism border border-accent/30 rounded-lg p-8 overflow-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <svg
          viewBox="0 0 800 500"
          className="w-full h-auto"
          style={{ minWidth: '800px', minHeight: '500px' }}
        >
          {/* Grid background */}
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-accent/10"
              />
            </pattern>
          </defs>
          <rect width="800" height="500" fill="url(#grid)" />

          {/* Venue outline */}
          <rect
            x="20"
            y="20"
            width="760"
            height="460"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-accent/30"
            rx="10"
          />

          {/* Render booth nodes */}
          {booths.map((booth, index) => (
            <motion.g
              key={booth.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              style={{ cursor: 'pointer' }}
            >
              {/* Booth rectangle */}
              <motion.rect
                x={booth.x - 60}
                y={booth.y - 40}
                width="120"
                height="80"
                fill={
                  booth.status === 'sold'
                    ? '#ef4444'
                    : booth.status === 'reserved'
                    ? '#eab308'
                    : '#10b981'
                }
                fillOpacity="0.2"
                stroke={
                  booth.status === 'sold'
                    ? '#ef4444'
                    : booth.status === 'reserved'
                    ? '#eab308'
                    : '#10b981'
                }
                strokeWidth="2"
                rx="4"
                whileHover={{ fillOpacity: 0.4, scale: 1.05 }}
                onClick={() => onSelectBooth(booth.id)}
              />

              {/* Booth label */}
              <text
                x={booth.x}
                y={booth.y - 10}
                textAnchor="middle"
                className="text-xs font-bold fill-foreground"
                style={{ pointerEvents: 'none' }}
              >
                {booth.name.slice(0, 10)}
              </text>

              {/* Status badge */}
              <text
                x={booth.x}
                y={booth.y + 10}
                textAnchor="middle"
                className="text-xs fill-muted-foreground"
                style={{ pointerEvents: 'none' }}
              >
                ${booth.price / 1000}K
              </text>
            </motion.g>
          ))}
        </svg>
      </motion.div>

      {/* Legend */}
      <motion.div
        className="grid grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        {[
          { status: 'available', color: 'bg-green-500/20', label: 'Available' },
          { status: 'reserved', color: 'bg-yellow-500/20', label: 'Reserved' },
          { status: 'sold', color: 'bg-red-500/20', label: 'Sold' },
        ].map((item, i) => (
          <Card
            key={i}
            className="p-3 border-accent/30 glassmorphism flex items-center gap-2"
          >
            <div className={`w-3 h-3 rounded ${item.color}`} />
            <span className="text-sm text-foreground">{item.label}</span>
          </Card>
        ))}
      </motion.div>

      {/* Booth List */}
      <motion.div
        className="space-y-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <h3 className="text-lg font-bold text-foreground">Booth Listings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {booths.map((booth, index) => (
            <motion.button
              key={booth.id}
              onClick={() => onSelectBooth(booth.id)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="text-left"
            >
              <Card className={`p-4 border-accent/30 glassmorphism hover:border-accent/70 transition-all cursor-pointer ${getStatusColor(booth.status)}`}>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="font-semibold text-foreground">{booth.name}</p>
                    <p className="text-sm text-muted-foreground">{booth.id}</p>
                  </div>
                  <Badge variant="outline" className="capitalize">
                    {booth.status}
                  </Badge>
                </div>
                <p className="text-sm font-bold text-accent mt-2">
                  ${booth.price.toLocaleString()}
                </p>
              </Card>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
