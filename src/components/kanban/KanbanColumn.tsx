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
    <div className="flex w-[270px] shrink-0 flex-col rounded-2xl border border-slate-800/80 bg-slate-950/60 backdrop-blur-xl shadow-xl shadow-black/40 overflow-hidden">
      {/* Column header */}
      <div
        className={cn(
          'flex items-center justify-between px-3.5 py-3 font-semibold text-xs border-b',
          column.headerColor
        )}
      >
        <div className="flex items-center gap-2">
          <span className="text-base leading-none">{column.emoji}</span>
          <span className="font-bold tracking-tight text-slate-100">{column.label}</span>
        </div>
        <div
          className={cn(
            'flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold border',
            leads.length > 0
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              : 'bg-slate-800/60 text-slate-400 border-slate-700/40'
          )}
        >
          {leads.length}
        </div>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={cn(
          'column-scroll flex flex-1 flex-col gap-2.5 overflow-y-auto p-2.5 min-h-[160px] transition-all duration-200',
          isOver && !isReadonly ? 'drag-over' : column.color
        )}
      >
        {leads.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-1.5 py-10 opacity-40">
            <div className="text-2xl">{column.emoji}</div>
            <p className="text-center text-xs text-slate-400 font-medium">Nenhum lead nesta etapa</p>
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
