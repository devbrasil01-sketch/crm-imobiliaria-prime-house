import type { KanbanColumn } from './types'

export const KANBAN_COLUMNS: KanbanColumn[] = [
  {
    id: 'novo_lead',
    label: 'Novo Lead',
    emoji: '🆕',
    color: 'bg-navy-900/40',
    headerColor: 'bg-navy-900/80 text-slate-200 border-b border-white/[0.08]',
    borderColor: 'border-white/10',
  },
  {
    id: 'primeiro_contato',
    label: 'Primeiro Contato',
    emoji: '📞',
    color: 'bg-sky-950/20',
    headerColor: 'bg-sky-950/60 text-sky-300 border-b border-sky-500/20',
    borderColor: 'border-sky-500/20',
  },
  {
    id: 'em_atendimento',
    label: 'Em Atendimento',
    emoji: '💬',
    color: 'bg-indigo-950/20',
    headerColor: 'bg-indigo-950/60 text-indigo-300 border-b border-indigo-500/20',
    borderColor: 'border-indigo-500/20',
  },
  {
    id: 'proposta_em_andamento',
    label: 'Proposta em Andamento',
    emoji: '📄',
    color: 'bg-gold-500/[0.06]',
    headerColor: 'bg-gold-500/15 text-gold-200 border-b border-gold-400/30 shadow-sm shadow-gold-500/5',
    borderColor: 'border-gold-400/30',
  },
  {
    id: 'venda_concretizada',
    label: 'Venda Concretizada',
    emoji: '🎉',
    color: 'bg-emerald-950/20',
    headerColor: 'bg-emerald-950/60 text-emerald-300 border-b border-emerald-500/20',
    borderColor: 'border-emerald-500/20',
  },
  {
    id: 'lead_descartado',
    label: 'Lead Descartado',
    emoji: '❌',
    color: 'bg-rose-950/20',
    headerColor: 'bg-rose-950/60 text-rose-300 border-b border-rose-500/20',
    borderColor: 'border-rose-500/20',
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

// ─── Opções da planilha CRM_Dinamico_Corretores.xlsx ────────────────────────

export const ETAPA_PLANILHA_OPTIONS = [
  { value: 'lead_recebido',            label: 'Lead Recebido' },
  { value: 'primeiro_contato',         label: 'Primeiro Contato' },
  { value: 'qualificacao',             label: 'Qualificação' },
  { value: 'simulacao_enviada',        label: 'Simulação Enviada' },
  { value: 'documentacao_solicitada',  label: 'Documentação Solicitada' },
  { value: 'analise_credito',          label: 'Análise de Crédito' },
  { value: 'credito_aprovado',         label: 'Crédito Aprovado' },
  { value: 'visita_agendada',          label: 'Visita Agendada' },
  { value: 'visita_realizada',         label: 'Visita Realizada' },
  { value: 'reserva',                  label: 'Reserva' },
  { value: 'proposta',                 label: 'Proposta' },
  { value: 'assinatura',               label: 'Assinatura' },
  { value: 'pos_venda',                label: 'Pós-venda' },
  { value: 'fechado',                  label: 'Fechado' },
  { value: 'perdido',                  label: 'Perdido' },
]

// Próxima Etapa usa as mesmas opções de Etapa
export const PROXIMA_ETAPA_OPTIONS = ETAPA_PLANILHA_OPTIONS

export const STATUS_LEAD_OPTIONS = [
  { value: 'ativo',              label: 'Ativo' },
  { value: 'aguardando_cliente', label: 'Aguardando Cliente' },
  { value: 'em_analise',         label: 'Em Análise' },
  { value: 'fechado',            label: 'Fechado' },
  { value: 'perdido',            label: 'Perdido' },
]

export const ETAPA_PLANILHA_LABELS: Record<string, string> = Object.fromEntries(
  ETAPA_PLANILHA_OPTIONS.map((o) => [o.value, o.label])
)

export const STATUS_LEAD_LABELS: Record<string, string> = Object.fromEntries(
  STATUS_LEAD_OPTIONS.map((o) => [o.value, o.label])
)

export const STATUS_LEAD_COLORS: Record<string, string> = {
  ativo:              'text-emerald-300',
  aguardando_cliente: 'text-amber-300',
  em_analise:         'text-sky-300',
  fechado:            'text-slate-400',
  perdido:            'text-rose-400',
}

