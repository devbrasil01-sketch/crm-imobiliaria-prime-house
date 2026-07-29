export const dynamic = 'force-dynamic'

import { CadastroForm } from '@/components/auth/CadastroForm'
import Image from 'next/image'

export const metadata = {
  title: 'Criar conta — Prime House Assessoria Imobiliária',
  description: 'Crie sua conta para acessar o CRM da Prime House.',
}

export default function CadastroPage() {
  return (
    <main className="min-h-screen bg-[#07090E] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Radial Gold & Obsidian Orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-yellow-600/5 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo Header */}
        <div className="mb-8 text-center flex flex-col items-center">
          <div className="relative mb-4 group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500/30 to-yellow-600/20 blur-md opacity-70 group-hover:opacity-100 transition duration-300" />
            <div className="relative flex h-24 w-auto items-center justify-center rounded-2xl bg-slate-950/80 p-4 border border-amber-500/30 shadow-2xl backdrop-blur-xl">
              <Image
                src="/logo.png"
                alt="Prime House Assessoria Imobiliária"
                width={180}
                height={70}
                className="h-16 w-auto object-contain brightness-110 drop-shadow-[0_2px_8px_rgba(212,175,55,0.3)]"
                priority
              />
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300 border border-amber-500/30 tracking-wide uppercase">
            CRECI: 53.507-J
          </span>
          <p className="mt-2 text-xs text-slate-400 font-medium">Crie sua conta para gerenciar seus atendimentos</p>
        </div>

        {/* Glassmorphic Form Card */}
        <div className="rounded-2xl border border-amber-500/20 bg-slate-900/60 backdrop-blur-2xl p-8 shadow-2xl shadow-black/80">
          <h2 className="mb-6 text-lg font-bold text-slate-100 tracking-tight flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            Criar nova conta
          </h2>
          <CadastroForm />
        </div>
      </div>
    </main>
  )
}
