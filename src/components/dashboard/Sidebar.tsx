'use client'

import { useState } from 'react'
import { Users, ChevronDown, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Profile } from '@/lib/types'

interface SidebarProps {
  corretores: Profile[]
  selectedCorretor: Profile | null
  onSelectCorretor: (corretor: Profile | null) => void
}

export function Sidebar({ corretores, selectedCorretor, onSelectCorretor }: SidebarProps) {
  const [expanded, setExpanded] = useState(true)
  const [query, setQuery] = useState('')

  const filtered = corretores.filter((c) => c.nome.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <aside className="glass animate-fade-up z-10 my-3 ml-3 flex w-64 shrink-0 flex-col overflow-hidden rounded-2xl sm:ml-4 !border-white/[0.07]">
      <div className="p-4">
        <div className="mb-4 flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold-400/30 bg-gold-400/10">
              <Users className="h-4 w-4 text-gold-300" />
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-white">Equipe</span>
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
            {corretores.length}
          </span>
        </div>

        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            id="sidebar-busca-corretor"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar corretor..."
            className="h-9 w-full rounded-xl border border-white/10 bg-navy-950/50 pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 transition-all focus:border-gold-400/60 focus:outline-none focus:ring-4 focus:ring-gold-400/10"
          />
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center justify-between rounded-xl px-2 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 transition-colors hover:text-white cursor-pointer"
        >
          <span>Corretores</span>
          <ChevronDown className={cn('h-4 w-4 transition-transform duration-300', !expanded && '-rotate-90')} />
        </button>

        <div
          className={cn(
            'grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
            expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          )}
        >
          <div className="column-scroll max-h-[calc(100vh-330px)] space-y-1 overflow-hidden pt-1">
            {filtered.length === 0 ? (
              <p className="px-3 py-3 text-xs italic text-slate-500">Nenhum corretor encontrado</p>
            ) : (
              filtered.map((corretor, i) => {
                const active = selectedCorretor?.id === corretor.id
                return (
                  <button
                    key={corretor.id}
                    onClick={() => (active ? onSelectCorretor(null) : onSelectCorretor(corretor))}
                    style={{ animationDelay: `${i * 40}ms` }}
                    className={cn(
                      'animate-fade-up group relative flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition-all duration-300 cursor-pointer',
                      active
                        ? 'border-gold-400/40 bg-gradient-to-r from-gold-400/15 to-transparent text-white'
                        : 'border-transparent text-slate-400 hover:translate-x-0.5 hover:bg-white/[0.04] hover:text-white'
                    )}
                  >
                    {active && <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-gold-300" />}
                    <div
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold transition-all',
                        active
                          ? 'bg-gradient-to-br from-gold-200 to-gold-500 text-navy-900 shadow-md shadow-gold-500/30'
                          : 'bg-navy-700/80 text-slate-300 group-hover:bg-navy-600'
                      )}
                    >
                      {corretor.nome.charAt(0).toUpperCase()}
                    </div>
                    <span className="truncate font-medium">{corretor.nome}</span>
                  </button>
                )
              })
            )}
          </div>
        </div>
      </div>

      <div className="mt-auto border-t border-white/[0.06] p-4">
        <p className="text-center text-[11px] leading-relaxed text-slate-500">
          Clique em um corretor para ver os leads dele em tempo real
        </p>
      </div>
    </aside>
  )
}
