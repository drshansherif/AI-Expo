'use client'

import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from 'next-themes'
import { RoleProvider } from '@/hooks/useRole'
import { OSStateProvider } from '@/hooks/useOSState'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'NEURAL-CLAW 2K26 | The Future of Neural Commerce',
  description: 'Multi-role event management operating system with real-time trading, smart tickets, and immersive exhibitor experiences',
  generator: 'v0.app',
  manifest: '/manifest.json',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  keywords: [
    'event management',
    'neural commerce',
    'ticket platform',
    'booth trading',
    'P2P transactions',
    'financial analytics',
  ],
  openGraph: {
    title: 'NEURAL-CLAW 2K26',
    description: 'The ultimate event management operating system',
    type: 'website',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'NEURAL-CLAW 2K26',
  },
  formatDetection: {
    telephone: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#050505" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className="font-sans antialiased dark">
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
          <RoleProvider>
            <OSStateProvider>
              {children}
              <Analytics />
              <ServiceWorkerRegister />
            </OSStateProvider>
          </RoleProvider>
        </ThemeProvider>
      </body>
    </html>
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
