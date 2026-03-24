'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Code2, Zap } from 'lucide-react'

interface SplashScreenProps {
  onComplete?: () => void
  duration?: number
}

export function SplashScreen({ onComplete, duration = 3000 }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      onComplete?.()
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onComplete])

  if (!isVisible) return null

  return (
    <motion.div
      className="fixed inset-0 bg-background z-[100] flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(0,243,255,.05)_25%,rgba(0,243,255,.05)_26%,transparent_27%,transparent_74%,rgba(0,243,255,.05)_75%,rgba(0,243,255,.05)_76%,transparent_77%,transparent)] bg-[length:50px_50px] animate-pulse" />
      </div>

      {/* Animated background orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center space-y-8 max-w-md px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        {/* Logo */}
        <motion.div
          className="flex justify-center"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="relative">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent to-secondary rounded-lg blur-xl opacity-50"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="relative bg-card p-4 rounded-lg border border-accent/30">
              <Zap className="w-12 h-12 text-accent" />
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          className="space-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h1 className="text-4xl font-black text-accent text-glow tracking-tighter">
            NEURAL
          </h1>
          <h2 className="text-2xl font-bold text-foreground">
            CLAW 2K26
          </h2>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-muted-foreground font-mono text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          INITIALIZING NEURAL MARKETPLACE...
        </motion.p>

        {/* Loading dots */}
        <motion.div
          className="flex gap-2 justify-center pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2.5 h-2.5 bg-accent rounded-full"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{
                delay: i * 0.15,
                duration: 1,
                repeat: Infinity,
              }}
            />
          ))}
        </motion.div>

        {/* Status text */}
        <motion.div
          className="space-y-1 pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <p className="text-xs text-muted-foreground font-mono">
            ▌ SYSTEM BOOT IN PROGRESS ▌
          </p>
          <motion.p
            className="text-xs text-accent/80 font-mono"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            CONNECTION ESTABLISHED
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Scanner effect */}
      <motion.div
        className="absolute inset-0 border-2 border-accent/20 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.div>
  )
}
