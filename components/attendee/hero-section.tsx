'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface HeroSectionProps {
  onContinue: () => void
}

const typewriterText = 'SYSTEM BOOT: NEURAL-CLAW 2K26 LOADING...'

export function HeroSection({ onContinue }: HeroSectionProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (displayedText.length < typewriterText.length) {
      const timer = setTimeout(() => {
        setDisplayedText(typewriterText.slice(0, displayedText.length + 1))
      }, 50)
      return () => clearTimeout(timer)
    } else {
      setIsComplete(true)
    }
  }, [displayedText])

  return (
    <motion.div
      className="relative min-h-96 flex flex-col items-center justify-center py-16 px-4 rounded-lg glassmorphism border border-accent/20 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/20 to-transparent" />
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center space-y-8 max-w-2xl">
        {/* Typewriter effect */}
        <div className="h-24 flex items-center justify-center">
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-accent text-glow tracking-wider">
            {displayedText}
            {!isComplete && <motion.span animate={{ opacity: [0, 1] }} transition={{ duration: 0.5, repeat: Infinity }}>
              ▮
            </motion.span>}
          </h2>
        </div>

        {/* Loading animation */}
        {!isComplete && (
          <motion.div className="flex gap-1 justify-center">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-accent rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ delay: i * 0.2, duration: 1, repeat: Infinity }}
              />
            ))}
          </motion.div>
        )}

        {/* Continue button - shows when typewriter is complete */}
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-4"
          >
            <div className="space-y-4">
              <p className="text-muted-foreground font-mono text-sm">
                → NEURAL NETWORK INITIALIZED
              </p>
              <p className="text-foreground/80 max-w-md">
                Welcome to the future of events. Browse premium tickets to NEURAL-CLAW 2K26 and join us.
              </p>
              <Button
                onClick={onContinue}
                className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2 group"
              >
                Enter System
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
