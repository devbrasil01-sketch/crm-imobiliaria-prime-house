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
  showCounters,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <div className="flex w-64 shrink-0 flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Column header */}
      <div
        className={cn(
          'flex items-center justify-between rounded-t-xl px-3 py-2.5',
          column.headerColor
        )}
      >
        <div className="flex items-center gap-1.5">
          <span className="text-base">{column.emoji}</span>
          <span className="text-xs font-semibold leading-tight">{column.label}</span>
        </div>
        <div
          className={cn(
            'flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold',
            leads.length > 0
              ? 'bg-white/70 text-current'
              : 'bg-white/40 text-current opacity-60'
          )}
        >
          {leads.length}
        </div>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={cn(
          'column-scroll flex flex-1 flex-col gap-2 overflow-y-auto p-2 min-h-40 transition-colors duration-200 rounded-b-xl',
          isOver && !isReadonly ? 'bg-blue-50 border-2 border-blue-300 border-dashed' : column.color
        )}
      >
        {leads.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-1 py-8">
            <div className="text-2xl opacity-30">{column.emoji}</div>
            <p className="text-center text-xs text-slate-400">Nenhum lead nesta etapa</p>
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
