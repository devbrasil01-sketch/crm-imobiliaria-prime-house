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
import { Plus } from 'lucide-react'
import type { Lead, Profile, FonteLead } from '@/lib/types'

const FONTE_OPTIONS = [
  { value: 'campanha_ativa', label: 'Campanha Ativa' },
  { value: 'repescagem', label: 'Repescagem' },
]

interface NovoLeadModalProps {
  open: boolean
  onClose: () => void
  profile: Profile
  onLeadCreated: (lead: Lead) => void
}

export function NovoLeadModal({ open, onClose, profile, onLeadCreated }: NovoLeadModalProps) {
  const supabase = createClient()

  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [empreendimento, setEmpreendimento] = useState('')
  const [fonte, setFonte] = useState<FonteLead>('campanha_ativa')
  const [observacoes, setObservacoes] = useState('')
  const [loading, setLoading] = useState(false)

  function resetForm() {
    setNome('')
    setTelefone('')
    setEmpreendimento('')
    setFonte('campanha_ativa')
    setObservacoes('')
  }

  function handleClose() {
    resetForm()
    onClose()
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!nome.trim() || !telefone.trim() || !empreendimento.trim()) {
      toast.error('Preencha todos os campos obrigatórios.')
      return
    }
    setLoading(true)
    const { data, error } = await supabase
      .from('leads')
      .insert({
        nome: nome.trim(),
        telefone: telefone.trim(),
        empreendimento: empreendimento.trim(),
        fonte,
        etapa: 'novo_lead',
        corretor_id: profile.id,
        observacoes: observacoes.trim() || null,
      })
      .select()
      .single()

    if (error) {
      toast.error('Erro ao criar lead. Tente novamente.')
    } else {
      toast.success(`Lead "${nome}" criado com sucesso!`)
      onLeadCreated(data as Lead)
      handleClose()
    }
    setLoading(false)
  }

  return (
    <Dialog open={open} onClose={handleClose} className="max-w-lg">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2 text-white">
          <span className="h-2 w-2 rounded-full bg-gold-400" />
          Novo Lead
        </DialogTitle>
        <DialogCloseButton onClose={handleClose} />
      </DialogHeader>
      <form onSubmit={handleSubmit}>
        <DialogBody className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="lead-nome">Nome do Cliente *</Label>
            <Input
              id="lead-nome"
              placeholder="Ex: Carlos Alberto"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-telefone">Telefone / WhatsApp *</Label>
            <Input
              id="lead-telefone"
              placeholder="(19) 99999-9999"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-empreendimento">Empreendimento *</Label>
            <Input
              id="lead-empreendimento"
              placeholder="Ex: Reserva Real, Edifício Jardins, etc."
              value={empreendimento}
              onChange={(e) => setEmpreendimento(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-fonte">Fonte / Origem *</Label>
            <Select
              value={fonte}
              onValueChange={(v) => setFonte(v as FonteLead)}
              options={FONTE_OPTIONS}
              placeholder="Selecione a fonte"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-observacoes">Observações Iniciais</Label>
            <textarea
              id="lead-observacoes"
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              placeholder="Resumo do primeiro atendimento, preferências do imóvel, etc."
              rows={3}
              className="w-full rounded-xl border border-white/10 bg-navy-950/50 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 hover:border-white/20 focus:outline-none focus:border-gold-400/70 focus:bg-navy-900/60 focus:ring-4 focus:ring-gold-400/15 resize-none"
            />
          </div>
        </DialogBody>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
            Cancelar
          </Button>
          <Button type="submit" variant="gold" disabled={loading} id="btn-salvar-lead">
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy-900 border-t-transparent" />
                Salvando...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Salvar Lead
              </span>
            )}
          </Button>
        </DialogFooter>
      </form>
    </Dialog>
  )
}
