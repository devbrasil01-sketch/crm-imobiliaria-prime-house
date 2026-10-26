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
        'group relative flex flex-col gap-2.5 rounded-2xl p-4 cursor-pointer select-none transition-all duration-300',
        'glass-card !border-white/[0.08] hover:!border-gold-400/40 hover:shadow-xl hover:shadow-gold-500/10',
        isBeingDragged && 'opacity-30 scale-95 shadow-2xl border-gold-400/50',
        isOverlay && 'shadow-2xl rotate-2 opacity-95 ring-2 ring-gold-400 bg-navy-900 border-gold-400',
        isReadonly && 'cursor-default hover:translate-y-0 hover:border-white/10'
      )}
      onClick={() => !isBeingDragged && onCardClick(lead)}
    >
      {/* Drag handle */}
      {!isReadonly && (
        <div
          {...attributes}
          {...listeners}
          className="absolute right-2.5 top-2.5 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity active:cursor-grabbing text-slate-400 hover:text-gold-300 p-1 rounded-lg hover:bg-white/[0.06]"
          onClick={(e) => e.stopPropagation()}
          aria-label="Arrastar lead"
        >
          <GripVertical className="h-4 w-4" />
        </div>
      )}

      {/* Lead name */}
      <p className="pr-6 font-display text-sm font-bold text-white leading-snug tracking-tight">
        {lead.nome}
      </p>

      {/* Details */}
      <div className="space-y-1.5">
        {/* Phone */}
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <Phone className="h-3.5 w-3.5 shrink-0 text-gold-400" />
          <span className="font-medium">{lead.telefone}</span>
        </div>

        {/* Empreendimento */}
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <Building className="h-3.5 w-3.5 shrink-0 text-gold-400" />
          <span className="truncate font-medium text-slate-200">{lead.empreendimento}</span>
        </div>
      </div>

      {/* Footer: fonte badge + nota indicator */}
      <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] mt-0.5">
        <Badge
          variant={lead.fonte === 'campanha_ativa' ? 'gold' : 'orange'}
          className="text-[10px] px-2.5 py-0.5"
        >
          {FONTE_LABELS[lead.fonte]}
        </Badge>
        {lead.observacoes && (
          <span
            title={lead.observacoes}
            className="flex items-center gap-1 text-[10px] text-gold-300 font-medium bg-gold-400/10 px-2 py-0.5 rounded-full border border-gold-400/20"
          >
            <FileText className="h-3 w-3" />
            <span>Nota</span>
          </span>
        )}
      </div>
    </div>
  )
}
