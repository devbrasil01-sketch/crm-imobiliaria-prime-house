'use client'

import { useState, useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  closestCorners,
} from '@dnd-kit/core'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { KANBAN_COLUMNS } from '@/lib/constants'
import { KanbanColumn } from './KanbanColumn'
import { LeadCard } from './LeadCard'
import { NovoLeadModal } from '@/components/modals/NovoLeadModal'
import { LeadDetailModal } from '@/components/modals/LeadDetailModal'
import type { Lead, Profile, EtapaLead } from '@/lib/types'

interface KanbanBoardProps {
  leads: Lead[]
  profile: Profile
  isReadonly: boolean
  novoLeadOpen: boolean
  onNovoLeadClose: () => void
  onLeadsChange: (leads: Lead[]) => void
  allLeads: Lead[]
  viewingCorretor: Profile | null
}

export function KanbanBoard({
  leads,
  profile,
  isReadonly,
  novoLeadOpen,
  onNovoLeadClose,
  onLeadsChange,
  allLeads,
  viewingCorretor,
}: KanbanBoardProps) {
  const supabase = createClient()

  const [activeLeadId, setActiveLeadId] = useState<string | null>(null)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  )

  const activeLead = leads.find((l) => l.id === activeLeadId) ?? null

  function handleDragStart(event: DragStartEvent) {
    setActiveLeadId(String(event.active.id))
  }

  async function handleDragEnd(event: DragEndEvent) {
    setActiveLeadId(null)
    const { active, over } = event

    if (!over) return

    const leadId = String(active.id)
    const newEtapa = String(over.id) as EtapaLead

    // over.id is either a column id or a card id — normalize to column
    const targetColumn = KANBAN_COLUMNS.find((col) => col.id === newEtapa)
    if (!targetColumn) {
      // over is a card; find which column it's in
      const overLead = leads.find((l) => l.id === String(over.id))
      if (!overLead || overLead.id === leadId) return
      await moveLeadToEtapa(leadId, overLead.etapa)
      return
    }

    const currentLead = leads.find((l) => l.id === leadId)
    if (!currentLead || currentLead.etapa === newEtapa) return

    await moveLeadToEtapa(leadId, newEtapa)
  }

  async function moveLeadToEtapa(leadId: string, newEtapa: EtapaLead) {
    const currentLead = allLeads.find((l) => l.id === leadId)
    if (!currentLead) return

    // Optimistic update
    const updatedLeads = allLeads.map((l) =>
      l.id === leadId ? { ...l, etapa: newEtapa, updated_at: new Date().toISOString() } : l
    )
    onLeadsChange(updatedLeads)

    const { error } = await supabase
      .from('leads')
      .update({ etapa: newEtapa, updated_at: new Date().toISOString() })
      .eq('id', leadId)

    if (error) {
      // Revert on error
      onLeadsChange(allLeads)
      toast.error('Erro ao mover lead. Tente novamente.')
    } else {
      const col = KANBAN_COLUMNS.find((c) => c.id === newEtapa)
      toast.success(`Lead movido para "${col?.label}"`)
    }
  }

  function handleCardClick(lead: Lead) {
    setSelectedLead(lead)
    setDetailOpen(true)
  }

  function handleLeadCreated(newLead: Lead) {
    onLeadsChange([newLead, ...allLeads])
  }

  function handleLeadUpdated(updatedLead: Lead) {
    onLeadsChange(allLeads.map((l) => (l.id === updatedLead.id ? updatedLead : l)))
    setSelectedLead(updatedLead)
  }

  function handleLeadDeleted(leadId: string) {
    onLeadsChange(allLeads.filter((l) => l.id !== leadId))
    setDetailOpen(false)
    setSelectedLead(null)
  }

  const getLeadsForColumn = useCallback(
    (etapa: EtapaLead) => leads.filter((l) => l.etapa === etapa),
    [leads]
  )

  const board = (
    <div className="kanban-scroll flex h-full gap-4 p-3.5 sm:p-4 pb-6">
      {KANBAN_COLUMNS.map((column) => (
        <KanbanColumn
          key={column.id}
          column={column}
          leads={getLeadsForColumn(column.id)}
          isReadonly={isReadonly}
          onCardClick={handleCardClick}
          showCounters={profile.role === 'gerente'}
        />
      ))}
    </div>
  )

  return (
    <>
      {isReadonly ? (
        <div className="h-full">{board}</div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="h-full">{board}</div>
          <DragOverlay dropAnimation={null}>
            {activeLead ? (
              <LeadCard
                lead={activeLead}
                isReadonly={false}
                onCardClick={() => {}}
                isDragging
              />
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      {/* Novo Lead Modal */}
      <NovoLeadModal
        open={novoLeadOpen}
        onClose={onNovoLeadClose}
        profile={profile}
        onLeadCreated={handleLeadCreated}
      />

      {/* Lead Detail Modal */}
      {selectedLead && (
        <LeadDetailModal
          open={detailOpen}
          onClose={() => { setDetailOpen(false); setSelectedLead(null) }}
          lead={selectedLead}
          isReadonly={isReadonly}
          onLeadUpdated={handleLeadUpdated}
          onLeadDeleted={handleLeadDeleted}
        />
      )}
    </>
  )
}
