'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/db-setup'
import type { Transaction } from '@/lib/db-setup'

export function useTransactions(attendeeId?: string, type?: string) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true)
        let query = supabase.from('transactions').select('*')

        if (attendeeId) {
          query = query.eq('attendee_id', attendeeId)
        }

        if (type) {
          query = query.eq('type', type)
        }

        const { data, error: fetchError } = await query.order('created_at', { ascending: false })

        if (fetchError) throw fetchError
        setTransactions(data || [])
      } catch (err) {
        console.error('[v0] Error fetching transactions:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch transactions')
      } finally {
        setLoading(false)
      }
    }

    fetchTransactions()

    // Subscribe to real-time changes
    const subscription = supabase
      .from('transactions')
      .on('*', (payload) => {
        console.log('[v0] Transactions update:', payload)
        // Refetch transactions on any change
        fetchTransactions()
      })
      .subscribe()

    return () => {
      subscription?.unsubscribe()
    }
  }, [attendeeId, type])

  return { transactions, loading, error }
}
