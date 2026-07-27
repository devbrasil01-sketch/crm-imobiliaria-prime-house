'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Lead, Profile } from '@/lib/types'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { KanbanBoard } from '@/components/kanban/KanbanBoard'

interface DashboardClientProps {
  profile: Profile
  initialLeads: Lead[]
  corretores: Profile[]
}

export function DashboardClient({ profile, initialLeads, corretores }: DashboardClientProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [novoLeadOpen, setNovoLeadOpen] = useState(false)
  const [viewingCorretor, setViewingCorretor] = useState<Profile | null>(null)

  // For gerente viewing a specific corretor's board
  const displayLeads = viewingCorretor
    ? leads.filter((l) => l.corretor_id === viewingCorretor.id)
    : leads

  const isReadonly = viewingCorretor !== null

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-100">
      <Header
        profile={profile}
        onNovoLead={() => setNovoLeadOpen(true)}
        viewingCorretor={viewingCorretor}
        onVoltar={() => setViewingCorretor(null)}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar — only for gerente */}
        {profile.role === 'gerente' && (
          <Sidebar
            corretores={corretores}
            selectedCorretor={viewingCorretor}
            onSelectCorretor={(c) => setViewingCorretor(c)}
          />
        )}

        {/* Main content */}
        <main className="flex-1 overflow-hidden">
          <KanbanBoard
            leads={displayLeads}
            profile={profile}
            isReadonly={isReadonly}
            novoLeadOpen={novoLeadOpen}
            onNovoLeadClose={() => setNovoLeadOpen(false)}
            onLeadsChange={setLeads}
            allLeads={leads}
            viewingCorretor={viewingCorretor}
          />
        </main>
      </div>
    </div>
  )
}
