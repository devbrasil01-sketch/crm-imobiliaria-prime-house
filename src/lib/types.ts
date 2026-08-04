export type EtapaLead =
  | 'novo_lead'
  | 'primeiro_contato'
  | 'em_atendimento'
  | 'proposta_em_andamento'
  | 'venda_concretizada'
  | 'lead_descartado'

export type EtapaPlanilha =
  | 'lead_recebido'
  | 'primeiro_contato'
  | 'qualificacao'
  | 'simulacao_enviada'
  | 'documentacao_solicitada'
  | 'analise_credito'
  | 'credito_aprovado'
  | 'visita_agendada'
  | 'visita_realizada'
  | 'reserva'
  | 'proposta'
  | 'assinatura'
  | 'pos_venda'
  | 'fechado'
  | 'perdido'

export type StatusLead =
  | 'ativo'
  | 'aguardando_cliente'
  | 'em_analise'
  | 'fechado'
  | 'perdido'

export type FonteLead = 'campanha_ativa' | 'repescagem'
export type RoleUsuario = 'corretor' | 'gerente'

export interface Profile {
  id: string
  nome: string
  email: string
  role: RoleUsuario
  created_at: string
}

export interface Lead {
  id: string
  nome: string
  telefone: string
  empreendimento: string
  fonte: FonteLead
  etapa: EtapaLead
  etapa_planilha: EtapaPlanilha | null
  proxima_etapa: EtapaPlanilha | null
  status_lead: StatusLead | null
  corretor_id: string
  observacoes: string | null
  created_at: string
  updated_at: string
}

export interface KanbanColumn {
  id: EtapaLead
  label: string
  emoji: string
  color: string
  headerColor: string
  borderColor: string
}
