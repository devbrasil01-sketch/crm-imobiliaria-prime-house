'use client'

import { useState } from 'react'
import { Users, ChevronDown, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Profile } from '@/lib/types'

interface SidebarProps {
  corretores: Profile[]
  selectedCorretor: Profile | null
  onSelectCorretor: (corretor: Profile | null) => void
}

export function Sidebar({ corretores, selectedCorretor, onSelectCorretor }: SidebarProps) {
  const [expanded, setExpanded] = useState(true)

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-amber-500/15 bg-slate-950/70 backdrop-blur-xl shadow-xl z-10">
      <div className="p-3.5">
        <div className="mb-3 flex items-center gap-2 px-2 py-1">
          <Users className="h-4 w-4 text-amber-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
            Equipe de Corretores
          </span>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-850 hover:border-slate-700 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <span>📋 Visualizar Equipe</span>
          </div>
          {expanded ? (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronRight className="h-4 w-4 text-slate-400" />
          )}
        </button>

        {expanded && (
          <div className="mt-2 space-y-1 pl-1">
            {corretores.length === 0 ? (
              <p className="px-3 py-3 text-xs text-slate-500 italic">Nenhum corretor cadastrado</p>
            ) : (
              corretores.map((corretor) => (
                <button
                  key={corretor.id}
                  onClick={() =>
                    selectedCorretor?.id === corretor.id
                      ? onSelectCorretor(null)
                      : onSelectCorretor(corretor)
                  }
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs transition-all cursor-pointer border',
                    selectedCorretor?.id === corretor.id
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 font-semibold shadow-inner'
                      : 'border-transparent text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
                  )}
                >
                  <div className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold',
                    selectedCorretor?.id === corretor.id
                      ? 'bg-amber-400 text-slate-950 shadow-sm shadow-amber-500/30'
                      : 'bg-slate-800 text-slate-300'
                  )}>
                    {corretor.nome.charAt(0).toUpperCase()}
                  </div>
                  <span className="truncate">{corretor.nome}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Bottom hint */}
      <div className="mt-auto border-t border-slate-800/80 p-3.5 bg-slate-900/40">
        <p className="text-center text-[11px] text-slate-500 leading-relaxed">
          Clique em um corretor para visualizar os leads dele em tempo real
        </p>
      </div>
    </aside>
  )
}
