'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Building2, Plus, LogOut, ArrowLeft, Eye } from 'lucide-react'
import { toast } from 'sonner'
import type { Profile } from '@/lib/types'

interface HeaderProps {
  profile: Profile
  onNovoLead: () => void
  viewingCorretor: Profile | null
  onVoltar: () => void
}

export function Header({ profile, onNovoLead, viewingCorretor, onVoltar }: HeaderProps) {
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    toast.success('Até logo!')
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm">
      {/* Left: Logo + viewing indicator */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
            <Building2 className="h-4 w-4 text-white" />
          </div>
          <span className="hidden text-base font-bold text-slate-900 sm:block">
            CRM Imobiliária
          </span>
        </div>

        {viewingCorretor && (
          <>
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 border border-amber-200">
              <Eye className="h-3 w-3" />
              Visualizando: {viewingCorretor.nome}
            </div>
            <button
              onClick={onVoltar}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700 transition-colors"
            >
              <ArrowLeft className="h-3 w-3" />
              Voltar
            </button>
          </>
        )}
      </div>

      {/* Right: User info + actions */}
      <div className="flex items-center gap-3">
        {/* User info */}
        <div className="hidden sm:flex flex-col items-end leading-tight">
          <span className="text-sm font-semibold text-slate-800">{profile.nome}</span>
          <Badge
            variant={profile.role === 'gerente' ? 'warning' : 'default'}
            className="text-[10px] px-1.5 py-0"
          >
            {profile.role === 'gerente' ? '👔 Gerente' : '🏠 Corretor'}
          </Badge>
        </div>

        {/* Avatar circle */}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
          {profile.nome.charAt(0).toUpperCase()}
        </div>

        {/* Novo Lead */}
        {!viewingCorretor && (
          <Button
            onClick={onNovoLead}
            size="sm"
            id="btn-novo-lead"
            className="gap-1.5 shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Novo Lead</span>
          </Button>
        )}

        {/* Logout */}
        <Button
          onClick={handleLogout}
          variant="ghost"
          size="icon"
          id="btn-logout"
          className="text-slate-500 hover:text-red-600 hover:bg-red-50"
          title="Sair"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}
