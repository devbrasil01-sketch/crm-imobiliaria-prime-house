import * as React from 'react'
import { cn } from '@/lib/utils'

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-11 w-full rounded-xl border border-white/10 bg-navy-950/50 px-3.5 py-1 text-sm text-slate-100 shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 placeholder:text-slate-500 hover:border-white/20 focus-visible:outline-none focus-visible:border-gold-400/70 focus-visible:bg-navy-900/60 focus-visible:ring-4 focus-visible:ring-gold-400/15 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export { Input }
