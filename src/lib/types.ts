export type EtapaLead =
  | 'novo_lead'
  | 'primeiro_contato'
  | 'em_atendimento'
  | 'proposta_em_andamento'
  | 'venda_concretizada'
  | 'lead_descartado'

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
