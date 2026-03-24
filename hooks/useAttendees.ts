'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/db-setup'
import type { Attendee } from '@/lib/db-setup'

export function useAttendees(email?: string) {
  const [attendees, setAttendees] = useState<Attendee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAttendees = async () => {
      try {
        setLoading(true)
        let query = supabase.from('attendees').select('*')

        if (email) {
          query = query.eq('email', email)
        }

        const { data, error: fetchError } = await query.order('created_at', { ascending: false })

        if (fetchError) throw fetchError
        setAttendees(data || [])
      } catch (err) {
        console.error('[v0] Error fetching attendees:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch attendees')
      } finally {
        setLoading(false)
      }
    }

    fetchAttendees()

    // Subscribe to real-time changes
    const subscription = supabase
      .from('attendees')
      .on('*', (payload) => {
        console.log('[v0] Attendees update:', payload)
        // Refetch attendees on any change
        fetchAttendees()
      })
      .subscribe()

    return () => {
      subscription?.unsubscribe()
    }
  }, [email])

  return { attendees, loading, error }
}
