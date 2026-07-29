import type { KanbanColumn } from './types'

export const KANBAN_COLUMNS: KanbanColumn[] = [
  {
    id: 'novo_lead',
    label: 'Novo Lead',
    emoji: '🆕',
    color: 'bg-slate-900/40',
    headerColor: 'bg-slate-900/80 text-slate-200 border-b border-slate-700/60',
    borderColor: 'border-slate-800/80',
  },
  {
    id: 'primeiro_contato',
    label: 'Primeiro Contato',
    emoji: '📞',
    color: 'bg-sky-950/20',
    headerColor: 'bg-sky-950/70 text-sky-300 border-b border-sky-500/30',
    borderColor: 'border-sky-900/40',
  },
  {
    id: 'em_atendimento',
    label: 'Em Atendimento',
    emoji: '💬',
    color: 'bg-indigo-950/20',
    headerColor: 'bg-indigo-950/70 text-indigo-300 border-b border-indigo-500/30',
    borderColor: 'border-indigo-900/40',
  },
  {
    id: 'proposta_em_andamento',
    label: 'Proposta em Andamento',
    emoji: '📄',
    color: 'bg-amber-950/25',
    headerColor: 'bg-amber-950/80 text-amber-300 border-b border-amber-500/40 shadow-sm shadow-amber-500/5',
    borderColor: 'border-amber-500/30',
  },
  {
    id: 'venda_concretizada',
    label: 'Venda Concretizada',
    emoji: '🎉',
    color: 'bg-emerald-950/20',
    headerColor: 'bg-emerald-950/70 text-emerald-300 border-b border-emerald-500/30',
    borderColor: 'border-emerald-900/40',
  },
  {
    id: 'lead_descartado',
    label: 'Lead Descartado',
    emoji: '❌',
    color: 'bg-rose-950/20',
    headerColor: 'bg-rose-950/70 text-rose-300 border-b border-rose-500/30',
    borderColor: 'border-rose-900/40',
  },
]

export const ETAPA_LABELS: Record<string, string> = {
  novo_lead: 'Novo Lead',
  primeiro_contato: 'Primeiro Contato',
  em_atendimento: 'Em Atendimento',
  proposta_em_andamento: 'Proposta em Andamento',
  venda_concretizada: 'Venda Concretizada',
  lead_descartado: 'Lead Descartado',
}

export const FONTE_LABELS: Record<string, string> = {
  campanha_ativa: 'Campanha Ativa',
  repescagem: 'Repescagem',
}
