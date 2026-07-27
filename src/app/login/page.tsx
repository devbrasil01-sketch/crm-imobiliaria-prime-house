export const dynamic = 'force-dynamic'

import { LoginForm } from '@/components/auth/LoginForm'
import { Building2 } from 'lucide-react'

export const metadata = {
  title: 'Login — CRM Imobiliária',
  description: 'Acesse sua conta para gerenciar seus leads.',
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      {/* Decorative orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Logo card */}
        <div className="mb-8 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/30 mb-4">
            <Building2 className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">CRM Imobiliária</h1>
          <p className="mt-1 text-sm text-slate-400">Gestão de Leads Inteligente</p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
          <h2 className="mb-6 text-lg font-semibold text-white">Entrar na sua conta</h2>
          <LoginForm />
        </div>
      </div>
    </main>
  )
}
