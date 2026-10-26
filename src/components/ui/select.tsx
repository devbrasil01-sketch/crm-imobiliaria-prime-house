'use client'

import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps {
  value: string
  onValueChange: (value: string) => void
  options: SelectOption[]
  placeholder?: string
  className?: string
  disabled?: boolean
}

function Select({ value, onValueChange, options, placeholder, className, disabled }: SelectProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        disabled={disabled}
        className={cn(
          'flex h-11 w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-navy-950/50 px-3.5 py-1 pr-9 text-sm text-slate-100 shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300 hover:border-white/20 focus-visible:outline-none focus-visible:border-gold-400/70 focus-visible:bg-navy-900/60 focus-visible:ring-4 focus-visible:ring-gold-400/15 disabled:cursor-not-allowed disabled:opacity-50',
          !value && 'text-slate-500',
          className
        )}
      >
        {placeholder && (
          <option value="" disabled className="bg-navy-900 text-slate-400">
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-navy-900 text-slate-100">
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-300/80" />
    </div>
  )
}

export { Select, type SelectOption }
