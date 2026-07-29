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
import { Pencil, Trash2, Save, X, Phone, Building, Calendar, Clock, FileText } from 'lucide-react'
import type { Lead, FonteLead } from '@/lib/types'
import { FONTE_LABELS, ETAPA_LABELS } from '@/lib/constants'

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
  const [loading, setLoading] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)

  function resetEdit() {
    setNome(lead.nome)
    setTelefone(lead.telefone)
    setEmpreendimento(lead.empreendimento)
    setFonte(lead.fonte)
    setObservacoes(lead.observacoes ?? '')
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

  return (
    <Dialog open={open} onClose={handleClose} className="max-w-lg">
      <DialogHeader>
        <div className="flex items-center gap-2">
          <DialogTitle>{editing ? 'Editar Lead' : 'Detalhes do Lead'}</DialogTitle>
          {!editing && (
            <Badge variant={lead.fonte === 'campanha_ativa' ? 'default' : 'orange'} className="text-[10px]">
              {FONTE_LABELS[lead.fonte]}
            </Badge>
          )}
        </div>
        <DialogCloseButton onClose={handleClose} />
      </DialogHeader>

      <DialogBody>
        {editing ? (
          /* Edit mode */
          <div className="space-y-3">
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
            <div className="space-y-1.5">
              <Label htmlFor="edit-observacoes">Observações</Label>
              <textarea
                id="edit-observacoes"
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
                placeholder="Resumo do atendimento, próximos passos, observações..."
                rows={4}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
              />
            </div>
          </div>
        ) : (
          /* View mode */
          <div className="space-y-3">
            <div>
              <p className="mb-0.5 text-xs font-medium uppercase tracking-wide text-slate-400">Nome</p>
              <p className="text-base font-semibold text-slate-900">{lead.nome}</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5">
              <Phone className="h-4 w-4 text-slate-400" />
              <div>
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Telefone</p>
                <p className="text-sm font-medium text-slate-700">{lead.telefone}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5">
              <Building className="h-4 w-4 text-slate-400" />
              <div>
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Empreendimento</p>
                <p className="text-sm font-medium text-slate-700">{lead.empreendimento}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 rounded-lg bg-slate-50 px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Etapa</p>
                <p className="mt-0.5 text-sm font-medium text-slate-700">{ETAPA_LABELS[lead.etapa]}</p>
              </div>
              <div className="flex-1 rounded-lg bg-slate-50 px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Fonte</p>
                <p className="mt-0.5 text-sm font-medium text-slate-700">{FONTE_LABELS[lead.fonte]}</p>
              </div>
            </div>

            {/* Observações */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
              <div className="flex items-center gap-1.5 mb-1.5">
                <FileText className="h-3.5 w-3.5 text-slate-400" />
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Observações</p>
              </div>
              {lead.observacoes ? (
                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{lead.observacoes}</p>
              ) : (
                <p className="text-sm text-slate-400 italic">Nenhuma observação registrada.</p>
              )}
            </div>

            <div className="flex gap-2 text-xs text-slate-400">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>Criado: {formatDate(lead.created_at)}</span>
              </div>
              <span>·</span>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>Atualizado: {formatDate(lead.updated_at)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Delete confirmation */}
        {deleteConfirm && !editing && (
          <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3">
            <p className="text-sm text-red-700 font-medium">
              ⚠️ Tem certeza que deseja excluir este lead? Esta ação não pode ser desfeita.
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
            <Button size="sm" onClick={handleSave} disabled={loading} id="btn-salvar-edicao">
              {loading ? (
                <span className="flex items-center gap-1.5">
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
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
