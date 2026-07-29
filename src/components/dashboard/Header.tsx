'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, LogOut, ArrowLeft, Eye } from 'lucide-react'
import { toast } from 'sonner'
import type { Profile } from '@/lib/types'
import Image from 'next/image'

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
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-amber-500/20 bg-slate-950/80 px-4 sm:px-6 backdrop-blur-xl shadow-lg z-20">
      {/* Left: Logo + viewing indicator */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-auto items-center justify-center rounded-xl bg-slate-900/90 px-3 py-1 border border-amber-500/30 shadow-inner">
            <Image
              src="/logo.png"
              alt="Prime House Assessoria Imobiliária"
              width={120}
              height={40}
              className="h-8 w-auto object-contain brightness-110 drop-shadow-[0_1px_4px_rgba(212,175,55,0.4)]"
              priority
            />
          </div>
          <div className="hidden md:flex flex-col leading-none">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Prime House
            </span>
            <span className="text-[10px] text-slate-400 font-medium">
              CRECI: 53.507-J
            </span>
          </div>
        </div>

        {viewingCorretor && (
          <>
            <span className="text-slate-700">|</span>
            <div className="flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300 border border-amber-500/30 backdrop-blur-md">
              <Eye className="h-3.5 w-3.5" />
              <span>Modo Leitura: <strong className="text-amber-200">{viewingCorretor.nome}</strong></span>
            </div>
            <button
              onClick={onVoltar}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar
            </button>
          </>
        )}
      </div>

      {/* Right: User info + actions */}
      <div className="flex items-center gap-3">
        {/* User info */}
        <div className="hidden sm:flex flex-col items-end leading-tight">
          <span className="text-xs font-semibold text-slate-200">{profile.nome}</span>
          <Badge
            variant={profile.role === 'gerente' ? 'warning' : 'gold'}
            className="text-[10px] px-2 py-0 mt-0.5"
          >
            {profile.role === 'gerente' ? '👔 Gerente' : '🏠 Corretor'}
          </Badge>
        </div>

        {/* Avatar circle */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 text-xs font-bold text-slate-950 shadow-md shadow-amber-500/20">
          {profile.nome.charAt(0).toUpperCase()}
        </div>

        {/* Novo Lead */}
        {!viewingCorretor && (
          <Button
            onClick={onNovoLead}
            size="sm"
            variant="gold"
            id="btn-novo-lead"
            className="gap-1.5 shadow-md shadow-amber-500/20"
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
          className="text-slate-400 hover:text-rose-400 hover:bg-rose-950/40"
          title="Sair"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}
