import { cn } from '@/lib/utils'

/**
 * Fundo animado premium: aurora azul/dourada + grade sutil + granulado.
 * Puramente decorativo (pointer-events: none).
 */
export function AmbientBackground({ className, intensity = 'default' }: { className?: string; intensity?: 'default' | 'soft' }) {
  const soft = intensity === 'soft'
  return (
    <div aria-hidden className={cn('app-bg z-0', className)}>
      <div
        className="app-bg__orb app-bg__orb--gold animate-float-slow"
        style={{ width: 520, height: 520, top: '-12%', left: '55%', opacity: soft ? 0.25 : 0.5 }}
      />
      <div
        className="app-bg__orb app-bg__orb--blue animate-float-slower"
        style={{ width: 620, height: 620, bottom: '-20%', left: '-10%', opacity: soft ? 0.35 : 0.55 }}
      />
      <div
        className="app-bg__orb app-bg__orb--gold animate-float-slower"
        style={{ width: 360, height: 360, bottom: '5%', right: '-8%', opacity: soft ? 0.15 : 0.3 }}
      />
      <div className="app-bg__grid" />
      <div className="app-bg__grain" />
    </div>
  )
}
