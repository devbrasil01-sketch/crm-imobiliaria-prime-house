'use client'

import { useDroppable } from '@dnd-kit/core'
import { cn } from '@/lib/utils'
import { LeadCard } from './LeadCard'
import type { Lead, KanbanColumn as KanbanColumnType } from '@/lib/types'

interface KanbanColumnProps {
  column: KanbanColumnType
  leads: Lead[]
  isReadonly: boolean
  onCardClick: (lead: Lead) => void
  showCounters: boolean
}

export function KanbanColumn({
  column,
  leads,
  isReadonly,
  onCardClick,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <div className="glass flex w-[280px] shrink-0 flex-col rounded-2xl !border-white/[0.08] shadow-2xl shadow-black/60 overflow-hidden transition-all duration-300">
      {/* Column header */}
      <div
        className={cn(
          'flex items-center justify-between px-4 py-3 font-semibold text-xs border-b backdrop-blur-md',
          column.headerColor
        )}
      >
        <div className="flex items-center gap-2">
          <span className="text-base leading-none drop-shadow-sm">{column.emoji}</span>
          <span className="font-display font-bold tracking-tight text-white">{column.label}</span>
        </div>
        <div
          className={cn(
            'flex h-5 min-w-[22px] items-center justify-center rounded-full px-2 text-[10px] font-bold border transition-colors',
            leads.length > 0
              ? 'bg-gold-400/20 text-gold-200 border-gold-400/40 shadow-sm shadow-gold-400/10'
              : 'bg-white/5 text-slate-400 border-white/10'
          )}
        >
          {leads.length}
        </div>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={cn(
          'column-scroll flex flex-1 flex-col gap-3 overflow-y-auto p-3 min-h-[180px] transition-all duration-300',
          isOver && !isReadonly ? 'drag-over' : column.color
        )}
      >
        {leads.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 py-12 opacity-30 select-none">
            <div className="text-3xl filter grayscale">{column.emoji}</div>
            <p className="text-center text-xs text-slate-300 font-medium">Nenhum lead nesta etapa</p>
          </div>
        ) : (
          leads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              isReadonly={isReadonly}
              onCardClick={onCardClick}
              isDragging={false}
            />
          ))
        )}
      </div>
    </div>
  )
}
