import { KanbanSquare, ShieldCheck, Sparkles } from 'lucide-react'
import { AmbientBackground } from '@/components/brand/AmbientBackground'
import { BrandLogo } from '@/components/brand/BrandLogo'

interface AuthShellProps {
  title: string
  subtitle: string
  children: React.ReactNode
}

const FEATURES = [
  { icon: KanbanSquare, title: 'Pipeline visual', text: 'Arraste seus leads por cada etapa da venda.' },
  { icon: Sparkles, title: 'Tudo em tempo real', text: 'Gerentes acompanham a equipe ao vivo.' },
  { icon: ShieldCheck, title: 'Seguro e privado', text: 'Cada corretor vê apenas os seus leads.' },
]

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-navy-950">
      <AmbientBackground />

      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-10">
        {/* ── Hero / Brand ─────────────────────────────── */}
        <section className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="animate-fade-up">
            <BrandLogo priority width={520} className="w-[280px] sm:w-[400px] lg:w-[520px]" />
          </div>

          <h1 className="animate-fade-up delay-1 mt-8 hidden font-display text-4xl font-bold leading-tight tracking-tight text-white lg:block xl:text-5xl">
            Seu próximo cliente
            <br />
            <span className="shimmer-text">começa aqui.</span>
          </h1>
          <p className="animate-fade-up delay-2 mt-4 hidden max-w-md text-base leading-relaxed text-slate-400 lg:block">
            O CRM da Laysa e Reis Imóveis para organizar atendimentos, acompanhar propostas e fechar mais vendas.
          </p>

          <ul className="mt-10 hidden w-full max-w-lg gap-3 lg:grid">
            {FEATURES.map((f, i) => (
              <li
                key={f.title}
                className={`glass-card animate-fade-up delay-${i + 3} flex items-center gap-4 rounded-2xl px-4 py-3.5`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-400/30 bg-gold-400/10 text-gold-300">
                  <f.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{f.title}</span>
                  <span className="block text-xs text-slate-400">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Form card ────────────────────────────────── */}
        <section className="animate-fade-up delay-2 mx-auto w-full max-w-md">
          <div className="glass-strong glass-gold-border rounded-3xl p-7 sm:p-9">
            <div className="mb-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">{title}</h2>
              <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>
            </div>
            {children}
          </div>
          <p className="mt-6 text-center text-[11px] tracking-wide text-slate-500">
            © {new Date().getFullYear()} Laysa e Reis Imóveis · Todos os direitos reservados
          </p>
        </section>
      </div>
    </main>
  )
}
