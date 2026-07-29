import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors border',
  {
    variants: {
      variant: {
        default: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
        gold: 'bg-amber-500/15 text-amber-300 border-amber-500/40 shadow-sm shadow-amber-500/10',
        secondary: 'bg-slate-800/80 text-slate-300 border-slate-700/60',
        destructive: 'bg-rose-950/60 text-rose-300 border-rose-800/50',
        success: 'bg-emerald-950/60 text-emerald-300 border-emerald-800/50',
        warning: 'bg-amber-950/60 text-amber-300 border-amber-800/50',
        orange: 'bg-orange-950/60 text-orange-300 border-orange-800/50',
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
