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
        'group relative flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition-all duration-150 cursor-pointer select-none',
        'hover:shadow-md hover:-translate-y-0.5 hover:border-slate-300',
        isBeingDragged && 'opacity-40 rotate-1 shadow-lg',
        isOverlay && 'shadow-xl rotate-2 opacity-95 ring-2 ring-blue-400',
        isReadonly && 'cursor-default hover:translate-y-0'
      )}
      onClick={() => !isBeingDragged && onCardClick(lead)}
    >
      {/* Drag handle */}
      {!isReadonly && (
        <div
          {...attributes}
          {...listeners}
          className="absolute right-2 top-2 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity active:cursor-grabbing text-slate-300 hover:text-slate-500"
          onClick={(e) => e.stopPropagation()}
          aria-label="Arrastar lead"
        >
          <GripVertical className="h-4 w-4" />
        </div>
      )}

      {/* Lead name */}
      <p className="pr-5 text-sm font-semibold text-slate-800 leading-tight">
        {lead.nome}
      </p>

      {/* Phone */}
      <div className="flex items-center gap-1.5 text-xs text-slate-500">
        <Phone className="h-3 w-3 shrink-0" />
        <span>{lead.telefone}</span>
      </div>

      {/* Empreendimento */}
      <div className="flex items-center gap-1.5 text-xs text-slate-500">
        <Building className="h-3 w-3 shrink-0" />
        <span className="truncate">{lead.empreendimento}</span>
      </div>

      {/* Footer: fonte badge + nota indicator */}
      <div className="flex items-center justify-between">
        <Badge
          variant={lead.fonte === 'campanha_ativa' ? 'default' : 'orange'}
          className="text-[10px] px-2 py-0.5"
        >
          {FONTE_LABELS[lead.fonte]}
        </Badge>
        {lead.observacoes && (
          <span title={lead.observacoes} className="flex items-center gap-0.5 text-[10px] text-slate-400">
            <FileText className="h-3 w-3" />
          </span>
        )}
      </div>
    </div>
  )
}
