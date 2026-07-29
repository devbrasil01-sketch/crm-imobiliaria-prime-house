'use client'

import { useState } from 'react'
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
    <div className="flex h-screen flex-col overflow-hidden bg-[#07090E] text-slate-100 relative">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 left-1/3 h-[400px] w-[600px] rounded-full bg-amber-500/5 blur-[140px]" />
        <div className="absolute bottom-0 right-10 h-[300px] w-[500px] rounded-full bg-yellow-600/5 blur-[120px]" />
      </div>

      <Header
        profile={profile}
        onNovoLead={() => setNovoLeadOpen(true)}
        viewingCorretor={viewingCorretor}
        onVoltar={() => setViewingCorretor(null)}
      />

      <div className="flex flex-1 overflow-hidden relative z-10">
        {/* Sidebar — only for gerente */}
        {profile.role === 'gerente' && (
          <Sidebar
            corretores={corretores}
            selectedCorretor={viewingCorretor}
            onSelectCorretor={(c) => setViewingCorretor(c)}
          />
        )}

        {/* Main content */}
        <main className="flex-1 overflow-hidden bg-slate-950/40">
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
