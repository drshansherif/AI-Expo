'use client'

import { motion } from 'framer-motion'

interface CyberSeparatorProps {
  variant?: 'horizontal' | 'vertical'
  animated?: boolean
  className?: string
}

export function CyberSeparator({
  variant = 'horizontal',
  animated = true,
  className = '',
}: CyberSeparatorProps) {
  if (variant === 'horizontal') {
    return (
      <div className={`relative h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent ${className}`}>
        {animated && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-accent to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        )}
      </div>
    )
  }

  return (
    <div className={`relative w-px bg-gradient-to-b from-transparent via-accent/50 to-transparent ${className}`}>
      {animated && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-accent to-transparent"
          animate={{ y: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}
    </div>
  )
}
