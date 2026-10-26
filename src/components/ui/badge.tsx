import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors border backdrop-blur-sm',
  {
    variants: {
      variant: {
        default: 'bg-gold-400/10 text-gold-200 border-gold-400/30',
        gold: 'bg-gold-400/15 text-gold-200 border-gold-400/35',
        secondary: 'bg-white/5 text-slate-300 border-white/10',
        destructive: 'bg-rose-500/10 text-rose-300 border-rose-400/30',
        success: 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30',
        warning: 'bg-sky-500/10 text-sky-200 border-sky-400/30',
        orange: 'bg-orange-500/10 text-orange-300 border-orange-400/30',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
