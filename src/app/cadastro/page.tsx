export const dynamic = 'force-dynamic'

import { CadastroForm } from '@/components/auth/CadastroForm'
import { Building2 } from 'lucide-react'

export const metadata = {
  title: 'Criar conta — CRM Imobiliária',
  description: 'Crie sua conta para começar a gerenciar seus leads.',
}

export default function CadastroPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      {/* Decorative orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/30 mb-4">
            <Building2 className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">CRM Imobiliária</h1>
          <p className="mt-1 text-sm text-slate-400">Crie sua conta gratuitamente</p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
          <h2 className="mb-6 text-lg font-semibold text-white">Criar nova conta</h2>
          <CadastroForm />
        </div>
      </div>
    </main>
  )
}
