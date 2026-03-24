'use client'

import { ThemeProvider } from 'next-themes'
import { RoleProvider } from '@/hooks/useRole'
import { OSStateProvider } from '@/hooks/useOSState'
import { ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
      <RoleProvider>
        <OSStateProvider>
          {children}
          <ServiceWorkerRegister />
        </OSStateProvider>
      </RoleProvider>
    </ThemeProvider>
  )
}

// Service worker registration component
function ServiceWorkerRegister() {
  if (typeof window !== 'undefined') {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('[v0] Service Worker registered:', registration)
        })
        .catch((error) => {
          console.error('[v0] Service Worker registration failed:', error)
        })
    }
  }
  return null
}
