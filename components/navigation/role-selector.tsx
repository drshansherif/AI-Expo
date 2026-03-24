'use client'

import { useRole, type Role } from '@/hooks/useRole'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Zap, ShoppingCart, BarChart3 } from 'lucide-react'

const roles: { id: Role; label: string; icon: any; description: string }[] = [
  {
    id: 'attendee',
    label: 'Neural Explorer',
    icon: ShoppingCart,
    description: 'Discover & purchase tickets',
  },
  {
    id: 'exhibitor',
    label: 'Space Operator',
    icon: Zap,
    description: 'Book & trade booth spaces',
  },
  {
    id: 'admin',
    label: 'Command Center',
    icon: BarChart3,
    description: 'Financial & event management',
  },
]

export function RoleSelector() {
  const { role, setRole } = useRole()

  return (
    <div className="flex gap-3 flex-wrap justify-center items-center">
      {roles.map((r) => {
        const Icon = r.icon
        const isActive = role === r.id

        return (
          <motion.div key={r.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => setRole(r.id)}
              className={`relative overflow-hidden group ${
                isActive
                  ? 'bg-accent text-accent-foreground border-accent'
                  : 'bg-card border-border hover:border-accent text-foreground'
              } border transition-all`}
              variant={isActive ? 'default' : 'outline'}
            >
              <div className="flex items-center gap-2 relative z-10">
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{r.label}</span>
              </div>

              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/20 to-accent/0"
                  transition={{ duration: 0.3 }}
                />
              )}
            </Button>
          </motion.div>
        )
      })}
    </div>
  )
}
