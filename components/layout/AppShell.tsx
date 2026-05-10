import { ReactNode } from 'react'
import { Topbar } from './Topbar'
import { Sidebar } from './Sidebar'
import { PhaseBanner } from './PhaseBanner'
import { Phase } from '@/lib/types'

interface Props {
  children: ReactNode
  phase?: Phase
  hasProposed?: boolean
}

export function AppShell({ children, phase = 1, hasProposed }: Props) {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Topbar phase={phase} />
      <PhaseBanner phase={phase} hasProposed={hasProposed} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
