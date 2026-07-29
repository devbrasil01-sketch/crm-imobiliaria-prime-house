'use client'

import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Phone, Building, GripVertical, FileText } from 'lucide-react'
import type { Lead } from '@/lib/types'
import { FONTE_LABELS } from '@/lib/constants'

interface LeadCardProps {
  lead: Lead
  isReadonly: boolean
  onCardClick: (lead: Lead) => void
  isDragging: boolean
}

export function LeadCard({ lead, isReadonly, onCardClick, isDragging: isOverlay }: LeadCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging: isBeingDragged,
  } = useDraggable({
    id: lead.id,
    disabled: isReadonly,
  })

  const style = {
    transform: CSS.Translate.toString(transform),
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group relative flex flex-col gap-2 rounded-xl border border-slate-800/90 bg-slate-900/80 p-3.5 shadow-md backdrop-blur-md transition-all duration-200 cursor-pointer select-none',
        'hover:shadow-lg hover:border-amber-500/40 hover:bg-slate-900 hover:-translate-y-0.5',
        isBeingDragged && 'opacity-40 rotate-1 shadow-2xl border-amber-500/50',
        isOverlay && 'shadow-2xl rotate-2 opacity-95 ring-2 ring-amber-400 bg-slate-900 border-amber-400',
        isReadonly && 'cursor-default hover:translate-y-0 hover:border-slate-800'
      )}
      onClick={() => !isBeingDragged && onCardClick(lead)}
    >
      {/* Drag handle */}
      {!isReadonly && (
        <div
          {...attributes}
          {...listeners}
          className="absolute right-2.5 top-2.5 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity active:cursor-grabbing text-slate-500 hover:text-amber-400 p-0.5 rounded"
          onClick={(e) => e.stopPropagation()}
          aria-label="Arrastar lead"
        >
          <GripVertical className="h-4 w-4" />
        </div>
      )}

      {/* Lead name */}
      <p className="pr-5 text-sm font-bold text-slate-100 leading-snug tracking-tight">
        {lead.nome}
      </p>

      {/* Phone */}
      <div className="flex items-center gap-1.5 text-xs text-slate-400">
        <Phone className="h-3 w-3 shrink-0 text-amber-400/80" />
        <span className="font-medium">{lead.telefone}</span>
      </div>

      {/* Empreendimento */}
      <div className="flex items-center gap-1.5 text-xs text-slate-400">
        <Building className="h-3 w-3 shrink-0 text-amber-400/80" />
        <span className="truncate font-medium text-slate-300">{lead.empreendimento}</span>
      </div>

      {/* Footer: fonte badge + nota indicator */}
      <div className="flex items-center justify-between pt-1 border-t border-slate-800/60 mt-0.5">
        <Badge
          variant={lead.fonte === 'campanha_ativa' ? 'gold' : 'orange'}
          className="text-[10px] px-2 py-0.5"
        >
          {FONTE_LABELS[lead.fonte]}
        </Badge>
        {lead.observacoes && (
          <span title={lead.observacoes} className="flex items-center gap-1 text-[10px] text-amber-400/90 font-medium bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
            <FileText className="h-3 w-3" />
            <span>Nota</span>
          </span>
        )}
      </div>
    </div>
  )
}
