'use client'

import { useState } from 'react'
import { Users, ChevronDown, ChevronRight, User } from 'lucide-react'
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
    <aside className="flex w-56 shrink-0 flex-col border-r border-slate-200 bg-white shadow-sm">
      <div className="p-3">
        <div className="mb-2 flex items-center gap-2 px-2 py-1">
          <Users className="h-4 w-4 text-slate-500" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Equipe
          </span>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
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
          <div className="mt-1 space-y-0.5 pl-2">
            {corretores.length === 0 ? (
              <p className="px-3 py-2 text-xs text-slate-400">Nenhum corretor cadastrado</p>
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
                    'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                    selectedCorretor?.id === corretor.id
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  )}
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-600">
                    {corretor.nome.charAt(0).toUpperCase()}
                  </div>
                  <span className="truncate text-xs">{corretor.nome}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Bottom hint */}
      <div className="mt-auto border-t border-slate-100 p-3">
        <p className="text-center text-[10px] text-slate-400 leading-relaxed">
          Clique em um corretor para visualizar o kanban dele em modo leitura
        </p>
      </div>
    </aside>
  )
}
