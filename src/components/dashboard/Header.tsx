'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BrandLogo } from '@/components/brand/BrandLogo'
import { Plus, LogOut, ArrowLeft, Eye } from 'lucide-react'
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
    <header className="glass relative z-20 mx-3 mt-3 flex h-20 shrink-0 items-center justify-between rounded-2xl px-4 sm:mx-4 sm:px-6 !border-white/[0.07]">
      {/* Gold hairline */}
      <div className="pointer-events-none absolute inset-x-16 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent" />

      {/* Left: Logo + viewing indicator */}
      <div className="flex min-w-0 items-center gap-4">
        <BrandLogo priority width={210} className="w-[150px] sm:w-[210px]" />

        {viewingCorretor && (
          <div className="animate-fade-up hidden items-center gap-3 md:flex">
            <span className="h-8 w-px bg-white/10" />
            <div className="flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1.5 text-xs font-semibold text-gold-200 backdrop-blur-md">
              <Eye className="h-3.5 w-3.5" />
              <span>
                Modo leitura: <strong className="text-white">{viewingCorretor.nome}</strong>
              </span>
            </div>
            <button
              onClick={onVoltar}
              className="group flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Voltar
            </button>
          </div>
        )}
      </div>

      {/* Right: User info + actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {!viewingCorretor && (
          <Button onClick={onNovoLead} variant="gold" id="btn-novo-lead" className="gap-1.5">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Novo Lead</span>
          </Button>
        )}

        <div className="mx-1 hidden h-8 w-px bg-white/10 sm:block" />

        <div className="flex items-center gap-3 rounded-2xl py-1 pl-1 pr-1 sm:pr-3">
          <div className="relative">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 font-display text-sm font-bold text-navy-900 shadow-lg shadow-gold-500/25 ring-2 ring-navy-900">
              {profile.nome.charAt(0).toUpperCase()}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-navy-900" />
          </div>
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="max-w-[140px] truncate text-sm font-semibold text-white">{profile.nome}</span>
            <Badge
              variant={profile.role === 'gerente' ? 'warning' : 'gold'}
              className="mt-1 w-fit px-2 py-0 text-[10px]"
            >
              {profile.role === 'gerente' ? 'Gerente' : 'Corretor'}
            </Badge>
          </div>
        </div>

        <Button
          onClick={handleLogout}
          variant="ghost"
          size="icon"
          id="btn-logout"
          className="text-slate-400 hover:bg-rose-500/10 hover:text-rose-300"
          title="Sair"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}
