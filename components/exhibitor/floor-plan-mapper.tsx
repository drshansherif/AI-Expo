'use client'

import { useOSState } from '@/hooks/useOSState'
import { motion } from 'framer-motion'
import { Eye } from 'lucide-react'

export function FloorPlanMapper() {
  const { booths } = useOSState()

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sold':
        return '#ef4444'
      case 'reserved':
        return '#f97316'
      case 'available':
        return '#10b981'
      default:
        return '#64748b'
    }
  }

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-foreground">
          Interactive <span className="text-accent">Floor Plan</span>
        </h3>
        <p className="text-muted-foreground">Hover over booths to view details</p>
      </div>

      <motion.div
        className="glassmorphism border border-accent/20 rounded-lg p-8 overflow-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <svg
          className="w-full h-auto min-h-96"
          viewBox="0 0 800 600"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Grid background */}
          <defs>
            <pattern id="floor-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(0,243,255,0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="600" fill="url(#floor-grid)" />

          {/* Hall outline */}
          <rect x="20" y="20" width="760" height="560" fill="none" stroke="rgba(0,243,255,0.2)" strokeWidth="2" />

          {/* Booth nodes */}
          {booths.map((booth, index) => {
            const color = getStatusColor(booth.status)

            return (
              <motion.g key={booth.id}>
                {/* Booth rectangle */}
                <motion.rect
                  x={booth.x}
                  y={booth.y}
                  width={booth.size}
                  height={booth.size}
                  fill={color}
                  opacity="0.1"
                  stroke={color}
                  strokeWidth="2"
                  rx="4"
                  whileHover={{ opacity: 0.2, strokeWidth: 3 }}
                  transition={{ duration: 0.2 }}
                  className="cursor-pointer"
                />

                {/* Booth label */}
                <motion.text
                  x={booth.x + booth.size / 2}
                  y={booth.y + booth.size / 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="12"
                  fill={color}
                  fontWeight="bold"
                  opacity="0.8"
                  className="pointer-events-none"
                >
                  {booth.id.split('-')[1]}
                </motion.text>

                {/* Status indicator circle */}
                <motion.circle
                  cx={booth.x + booth.size - 10}
                  cy={booth.y + 10}
                  r="6"
                  fill={color}
                  animate={
                    booth.status === 'available'
                      ? { r: [6, 8, 6] }
                      : { opacity: [0.6, 1, 0.6] }
                  }
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.g>
            )
          })}
        </svg>
      </motion.div>

      {/* Legend */}
      <motion.div
        className="grid grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {[
          { status: 'Available', color: '#10b981' },
          { status: 'Reserved', color: '#f97316' },
          { status: 'Sold', color: '#ef4444' },
        ].map((item) => (
          <div key={item.status} className="flex items-center gap-2 text-sm">
            <div
              className="w-4 h-4 rounded"
              style={{ backgroundColor: item.color, opacity: 0.6 }}
            />
            <span className="text-foreground">{item.status}</span>
          </div>
        ))}
      </motion.div>

      {/* Info Panel */}
      <motion.div
        className="glassmorphism border border-accent/20 rounded-lg p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-start gap-2 text-sm">
          <Eye className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
          <p className="text-foreground/80">
            Click on any booth to view detailed information, pricing, and available amenities.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
