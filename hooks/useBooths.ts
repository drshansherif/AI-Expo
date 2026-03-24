'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/db-setup'
import type { Booth } from '@/lib/db-setup'

export function useBooths(status?: string) {
  const [booths, setBooths] = useState<Booth[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBooths = async () => {
      try {
        setLoading(true)
        let query = supabase.from('booths').select('*')

        if (status) {
          query = query.eq('status', status)
        }

        const { data, error: fetchError } = await query.order('booth_number', { ascending: true })

        if (fetchError) throw fetchError
        setBooths(data || [])
      } catch (err) {
        console.error('[v0] Error fetching booths:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch booths')
      } finally {
        setLoading(false)
      }
    }

    fetchBooths()

    // Subscribe to real-time changes
    const subscription = supabase
      .from('booths')
      .on('*', (payload) => {
        console.log('[v0] Booths update:', payload)
        // Refetch booths on any change
        fetchBooths()
      })
      .subscribe()

    return () => {
      subscription?.unsubscribe()
    }
  }, [status])

  return { booths, loading, error }
}
