'use client'

import { useRole } from '@/hooks/useRole'
import { MainNav } from '@/components/navigation/main-nav'
import { RoleSelector } from '@/components/navigation/role-selector'
import { AttendeeModule } from '@/components/attendee/attendee-module'
import { ExhibitorModule } from '@/components/exhibitor/exhibitor-module'
import { AdminModule } from '@/components/admin/admin-module'
import { motion, AnimatePresence } from 'framer-motion'

export default function Home() {
  const { role } = useRole()

  const renderModule = () => {
    switch (role) {
      case 'attendee':
        return <AttendeeModule />
      case 'exhibitor':
        return <ExhibitorModule />
      case 'admin':
        return <AdminModule />
      default:
        return <AttendeeModule />
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <MainNav />
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header Section */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-accent text-glow">NEURAL-CLAW 2K26</span>
            </h2>
            <p className="text-muted-foreground text-lg font-mono">
              ENTER YOUR ROLE TO PROCEED → SYSTEM AWAITING INPUT
            </p>
          </motion.div>

          {/* Role Selector */}
          <motion.div
            className="flex justify-center mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <RoleSelector />
          </motion.div>

          {/* Content Area */}
          <AnimatePresence mode="wait">
            <motion.div
              key={role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {renderModule()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}
