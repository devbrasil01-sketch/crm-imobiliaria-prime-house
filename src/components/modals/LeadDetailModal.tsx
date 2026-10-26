'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogBody,
  DialogFooter,
  DialogCloseButton,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import {
  Pencil,
  Trash2,
  Save,
  X,
  Phone,
  Building,
  Calendar,
  Clock,
  FileText,
  ListChecks,
  ArrowRight,
  CircleDot,
} from 'lucide-react'
import type { Lead, FonteLead, EtapaPlanilha, StatusLead } from '@/lib/types'
import {
  FONTE_LABELS,
  ETAPA_LABELS,
  ETAPA_PLANILHA_OPTIONS,
  ETAPA_PLANILHA_LABELS,
  PROXIMA_ETAPA_OPTIONS,
  STATUS_LEAD_OPTIONS,
  STATUS_LEAD_LABELS,
  STATUS_LEAD_COLORS,
} from '@/lib/constants'

const FONTE_OPTIONS = [
  { value: 'campanha_ativa', label: 'Campanha Ativa' },
  { value: 'repescagem', label: 'Repescagem' },
]

interface LeadDetailModalProps {
  open: boolean
  onClose: () => void
  lead: Lead
  isReadonly: boolean
  onLeadUpdated: (lead: Lead) => void
  onLeadDeleted: (id: string) => void
}

export function LeadDetailModal({
  open,
  onClose,
  lead,
  isReadonly,
  onLeadUpdated,
  onLeadDeleted,
}: LeadDetailModalProps) {
  const supabase = createClient()

  const [editing, setEditing] = useState(false)
  const [nome, setNome] = useState(lead.nome)
  const [telefone, setTelefone] = useState(lead.telefone)
  const [empreendimento, setEmpreendimento] = useState(lead.empreendimento)
  const [fonte, setFonte] = useState<FonteLead>(lead.fonte)
  const [observacoes, setObservacoes] = useState(lead.observacoes ?? '')
  const [etapaPlanilha, setEtapaPlanilha] = useState<EtapaPlanilha | ''>(lead.etapa_planilha ?? '')
  const [proximaEtapa, setProximaEtapa] = useState<EtapaPlanilha | ''>(lead.proxima_etapa ?? '')
  const [statusLead, setStatusLead] = useState<StatusLead | ''>(lead.status_lead ?? '')
  const [loading, setLoading] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)

  function resetEdit() {
    setNome(lead.nome)
    setTelefone(lead.telefone)
    setEmpreendimento(lead.empreendimento)
    setFonte(lead.fonte)
    setObservacoes(lead.observacoes ?? '')
    setEtapaPlanilha(lead.etapa_planilha ?? '')
    setProximaEtapa(lead.proxima_etapa ?? '')
    setStatusLead(lead.status_lead ?? '')
    setEditing(false)
    setDeleteConfirm(false)
  }

  function handleClose() {
    resetEdit()
    onClose()
  }

  async function handleSave() {
    if (!nome.trim() || !telefone.trim() || !empreendimento.trim()) {
      toast.error('Preencha todos os campos.')
      return
    }
    setLoading(true)
    const updates = {
      nome: nome.trim(),
      telefone: telefone.trim(),
      empreendimento: empreendimento.trim(),
      fonte,
      observacoes: observacoes.trim() || null,
      etapa_planilha: etapaPlanilha || null,
      proxima_etapa: proximaEtapa || null,
      status_lead: statusLead || null,
      updated_at: new Date().toISOString(),
    }
    const { data, error } = await supabase
      .from('leads')
      .update(updates)
      .eq('id', lead.id)
      .select()
      .single()

    if (error) {
      toast.error('Erro ao atualizar lead.')
    } else {
      toast.success('Lead atualizado com sucesso!')
      onLeadUpdated(data as Lead)
      setEditing(false)
    }
    setLoading(false)
  }

  async function handleDelete() {
    if (!deleteConfirm) {
      setDeleteConfirm(true)
      return
    }
    setLoading(true)
    const { error } = await supabase.from('leads').delete().eq('id', lead.id)
    if (error) {
      toast.error('Erro ao deletar lead.')
      setLoading(false)
    } else {
      toast.success('Lead removido.')
      onLeadDeleted(lead.id)
    }
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const statusColor = lead.status_lead ? STATUS_LEAD_COLORS[lead.status_lead] ?? 'text-slate-300' : 'text-slate-500'

  return (
    <Dialog open={open} onClose={handleClose} className="max-w-lg">
      <DialogHeader>
        <div className="flex items-center gap-2.5">
          <DialogTitle>{editing ? 'Editar Lead' : 'Detalhes do Lead'}</DialogTitle>
          {!editing && (
            <Badge variant={lead.fonte === 'campanha_ativa' ? 'gold' : 'orange'} className="text-[10px]">
              {FONTE_LABELS[lead.fonte]}
            </Badge>
          )}
        </div>
        <DialogCloseButton onClose={handleClose} />
      </DialogHeader>

      <DialogBody>
        {editing ? (
          /* ── Modo Edição ── */
          <div className="space-y-3.5">
            <div className="space-y-1.5">
              <Label htmlFor="edit-nome">Nome</Label>
              <Input id="edit-nome" value={nome} onChange={(e) => setNome(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-telefone">Telefone</Label>
              <Input id="edit-telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-empreendimento">Empreendimento</Label>
              <Input
                id="edit-empreendimento"
                value={empreendimento}
                onChange={(e) => setEmpreendimento(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Fonte</Label>
              <Select
                value={fonte}
                onValueChange={(v) => setFonte(v as FonteLead)}
                options={FONTE_OPTIONS}
              />
            </div>

            {/* ── Campos da Planilha ── */}
            <div className="glass-card rounded-2xl !border-white/[0.08] p-4 space-y-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gold-300 flex items-center gap-1.5">
                <ListChecks className="h-4 w-4 text-gold-400" />
                Pipeline de Vendas
              </p>

              <div className="space-y-1.5">
                <Label htmlFor="edit-etapa-planilha">Etapa Atual</Label>
                <Select
                  value={etapaPlanilha}
                  onValueChange={(v) => setEtapaPlanilha(v as EtapaPlanilha)}
                  options={ETAPA_PLANILHA_OPTIONS}
                  placeholder="Selecione a etapa..."
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="edit-proxima-etapa">Próxima Etapa</Label>
                <Select
                  value={proximaEtapa}
                  onValueChange={(v) => setProximaEtapa(v as EtapaPlanilha)}
                  options={PROXIMA_ETAPA_OPTIONS}
                  placeholder="Selecione a próxima etapa..."
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="edit-status-lead">Status</Label>
                <Select
                  value={statusLead}
                  onValueChange={(v) => setStatusLead(v as StatusLead)}
                  options={STATUS_LEAD_OPTIONS}
                  placeholder="Selecione o status..."
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-observacoes">Observações / Histórico de Atendimento</Label>
              <textarea
                id="edit-observacoes"
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
                placeholder="Resumo do atendimento, preferências do cliente, próximos passos..."
                rows={4}
                className="w-full rounded-xl border border-white/10 bg-navy-950/50 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 hover:border-white/20 focus:outline-none focus:border-gold-400/70 focus:bg-navy-900/60 focus:ring-4 focus:ring-gold-400/15 resize-none"
              />
            </div>
          </div>
        ) : (
          /* ── Modo Visualização ── */
          <div className="space-y-4">
            <div>
              <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-400">Cliente</p>
              <p className="font-display text-xl font-bold text-white tracking-tight">{lead.nome}</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl glass-card !border-white/[0.08] p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-400/10 text-gold-300 border border-gold-400/30">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide font-medium text-slate-400">Telefone / WhatsApp</p>
                <p className="text-sm font-semibold text-slate-100">{lead.telefone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl glass-card !border-white/[0.08] p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-400/10 text-gold-300 border border-gold-400/30">
                <Building className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide font-medium text-slate-400">Empreendimento de Interesse</p>
                <p className="text-sm font-semibold text-slate-100">{lead.empreendimento}</p>
              </div>
            </div>

            {/* Etapa Kanban + Fonte */}
            <div className="flex items-center gap-3">
              <div className="flex-1 rounded-2xl glass-card !border-white/[0.08] p-3.5">
                <p className="text-[10px] uppercase tracking-wide font-medium text-slate-400">Etapa Kanban</p>
                <p className="mt-0.5 text-sm font-semibold text-gold-300">{ETAPA_LABELS[lead.etapa]}</p>
              </div>
              <div className="flex-1 rounded-2xl glass-card !border-white/[0.08] p-3.5">
                <p className="text-[10px] uppercase tracking-wide font-medium text-slate-400">Origem / Fonte</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-200">{FONTE_LABELS[lead.fonte]}</p>
              </div>
            </div>

            {/* ── Pipeline de Vendas (campos da planilha) ── */}
            <div className="rounded-2xl glass-card !border-white/[0.08] overflow-hidden">
              <div className="px-4 py-3 border-b border-white/[0.06] flex items-center gap-2">
                <ListChecks className="h-4 w-4 text-gold-400" />
                <p className="text-[11px] font-bold uppercase tracking-wider text-gold-300">Pipeline de Vendas</p>
              </div>
              <div className="grid grid-cols-3 divide-x divide-white/[0.06]">
                {/* Etapa Atual */}
                <div className="px-3.5 py-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <ListChecks className="h-3 w-3 text-slate-500" />
                    <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Etapa</p>
                  </div>
                  {lead.etapa_planilha ? (
                    <p className="text-xs font-semibold text-gold-300 leading-tight">
                      {ETAPA_PLANILHA_LABELS[lead.etapa_planilha]}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-500 italic">—</p>
                  )}
                </div>

                {/* Próxima Etapa */}
                <div className="px-3.5 py-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <ArrowRight className="h-3 w-3 text-slate-500" />
                    <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Próx. Etapa</p>
                  </div>
                  {lead.proxima_etapa ? (
                    <p className="text-xs font-semibold text-sky-300 leading-tight">
                      {ETAPA_PLANILHA_LABELS[lead.proxima_etapa]}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-500 italic">—</p>
                  )}
                </div>

                {/* Status */}
                <div className="px-3.5 py-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <CircleDot className="h-3 w-3 text-slate-500" />
                    <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Status</p>
                  </div>
                  {lead.status_lead ? (
                    <p className={`text-xs font-semibold leading-tight ${statusColor}`}>
                      {STATUS_LEAD_LABELS[lead.status_lead]}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-500 italic">—</p>
                  )}
                </div>
              </div>
            </div>

            {/* Observações */}
            <div className="rounded-2xl glass-card !border-white/[0.08] p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-4 w-4 text-gold-400" />
                <p className="text-[11px] font-bold uppercase tracking-wider text-gold-300">Observações & Histórico</p>
              </div>
              {lead.observacoes ? (
                <p className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">{lead.observacoes}</p>
              ) : (
                <p className="text-xs text-slate-500 italic">Nenhuma observação registrada para este lead.</p>
              )}
            </div>

            <div className="flex gap-3 text-[11px] text-slate-500 pt-1">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3 text-slate-400" />
                <span>Criado: {formatDate(lead.created_at)}</span>
              </div>
              <span>·</span>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-slate-400" />
                <span>Atualizado: {formatDate(lead.updated_at)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Delete confirmation */}
        {deleteConfirm && !editing && (
          <div className="mt-3 rounded-xl border border-rose-500/30 bg-rose-950/50 p-3.5">
            <p className="text-xs text-rose-300 font-medium leading-relaxed">
              ⚠️ Tem certeza que deseja excluir este lead? Esta ação não poderá ser desfeita.
            </p>
          </div>
        )}
      </DialogBody>

      <DialogFooter className="justify-between">
        {/* Left: Delete button */}
        {!isReadonly && !editing && (
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={loading}
            id="btn-deletar-lead"
            className={deleteConfirm ? 'animate-pulse' : ''}
          >
            <Trash2 className="h-4 w-4" />
            {deleteConfirm ? 'Confirmar exclusão' : 'Excluir'}
          </Button>
        )}
        {editing && (
          <Button variant="outline" size="sm" onClick={resetEdit} disabled={loading}>
            <X className="h-4 w-4" />
            Cancelar
          </Button>
        )}

        {/* Right: Edit/Save */}
        <div className="flex gap-2 ml-auto">
          {!isReadonly && !editing && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditing(true)}
              id="btn-editar-lead"
            >
              <Pencil className="h-4 w-4" />
              Editar
            </Button>
          )}
          {editing && (
            <Button variant="gold" size="sm" onClick={handleSave} disabled={loading} id="btn-salvar-edicao">
              {loading ? (
                <span className="flex items-center gap-1.5">
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                  Salvando...
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <Save className="h-4 w-4" />
                  Salvar
                </span>
              )}
            </Button>
          )}
          {!editing && (
            <Button variant="outline" size="sm" onClick={handleClose}>
              Fechar
            </Button>
          )}
        </div>
      </DialogFooter>
    </Dialog>
  )
}
