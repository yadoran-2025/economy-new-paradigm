'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import type { RealtimeChannel, SupabaseClient } from '@supabase/supabase-js'

interface RealTimeContextValue {
  supabase: SupabaseClient | null
  subscribe: (channel: string, callback: (payload: unknown) => void) => RealtimeChannel | null
}

const RealTimeContext = createContext<RealTimeContextValue>({
  supabase: null,
  subscribe: () => null,
})

const isConfigured =
  typeof process !== 'undefined' &&
  process.env.NEXT_PUBLIC_SUPABASE_URL?.startsWith('https://') &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('placeholder')

export function RealTimeProvider({ children }: { children: ReactNode }) {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null)

  useEffect(() => {
    if (!isConfigured) return
    import('@/lib/supabase/client').then(({ createClient }) => {
      setSupabase(createClient())
    })
    return () => {
      supabase?.removeAllChannels()
    }
  }, [])

  function subscribe(channelName: string, callback: (payload: unknown) => void) {
    if (!supabase) return null
    return supabase
      .channel(channelName)
      .on('postgres_changes', { event: '*', schema: 'public' }, callback)
      .subscribe()
  }

  return (
    <RealTimeContext.Provider value={{ supabase, subscribe }}>
      {children}
    </RealTimeContext.Provider>
  )
}

export function useRealTime() {
  return useContext(RealTimeContext)
}
