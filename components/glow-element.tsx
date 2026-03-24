'use client'

import { motion } from 'framer-motion'
import React from 'react'

interface GlowElementProps {
  children: React.ReactNode
  intensity?: 'light' | 'medium' | 'strong'
  color?: 'cyan' | 'purple' | 'blue'
  className?: string
}

export function GlowElement({
  children,
  intensity = 'medium',
  color = 'cyan',
  className = '',
}: GlowElementProps) {
  const colorMap = {
    cyan: 'rgba(0, 243, 255, 0.3)',
    purple: 'rgba(124, 58, 237, 0.3)',
    blue: 'rgba(6, 182, 212, 0.3)',
  }

  const intensityMap = {
    light: { blur: '8px', offset: '4px' },
    medium: { blur: '12px', offset: '6px' },
    strong: { blur: '20px', offset: '8px' },
  }

  const settings = intensityMap[intensity]

  return (
    <motion.div
      className={`relative inline-block ${className}`}
      animate={{
        filter: ['drop-shadow(0 0 8px transparent)', `drop-shadow(0 0 16px ${colorMap[color]})`],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatType: 'reverse',
      }}
    >
      {children}
    </motion.div>
  )
}

interface GlowTextProps {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function GlowText({ children, size = 'md', className = '' }: GlowTextProps) {
  const sizeMap = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-2xl',
  }

  return (
    <motion.span
      className={`${sizeMap[size]} font-bold text-accent text-glow ${className}`}
      animate={{ opacity: [0.8, 1, 0.8] }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      {children}
    </motion.span>
  )
}
