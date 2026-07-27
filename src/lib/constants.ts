import type { KanbanColumn } from './types'

export const KANBAN_COLUMNS: KanbanColumn[] = [
  {
    id: 'novo_lead',
    label: 'Novo Lead',
    emoji: '🆕',
    color: 'bg-slate-50',
    headerColor: 'bg-slate-100 text-slate-700',
    borderColor: 'border-slate-300',
  },
  {
    id: 'primeiro_contato',
    label: 'Primeiro Contato',
    emoji: '📞',
    color: 'bg-blue-50',
    headerColor: 'bg-blue-100 text-blue-700',
    borderColor: 'border-blue-300',
  },
  {
    id: 'em_atendimento',
    label: 'Em Atendimento',
    emoji: '💬',
    color: 'bg-indigo-50',
    headerColor: 'bg-indigo-100 text-indigo-700',
    borderColor: 'border-indigo-300',
  },
  {
    id: 'proposta_em_andamento',
    label: 'Proposta em Andamento',
    emoji: '📄',
    color: 'bg-amber-50',
    headerColor: 'bg-amber-100 text-amber-700',
    borderColor: 'border-amber-300',
  },
  {
    id: 'venda_concretizada',
    label: 'Venda Concretizada',
    emoji: '🎉',
    color: 'bg-green-50',
    headerColor: 'bg-green-100 text-green-700',
    borderColor: 'border-green-300',
  },
  {
    id: 'lead_descartado',
    label: 'Lead Descartado',
    emoji: '❌',
    color: 'bg-red-50',
    headerColor: 'bg-red-100 text-red-700',
    borderColor: 'border-red-300',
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
