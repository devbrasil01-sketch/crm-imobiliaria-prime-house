'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

interface DialogProps {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  className?: string
}

function Dialog({ open, onClose, children, className }: DialogProps) {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-navy-950/70 backdrop-blur-md animate-in fade-in-0"
        onClick={onClose}
      />
      {/* Panel */}
      <div
        className={cn(
          'glass-strong relative z-10 w-full max-w-md rounded-3xl zoom-in-95 text-slate-100 overflow-hidden',
          className
        )}
        role="dialog"
        aria-modal="true"
      >
        {/* Gold hairline on top */}
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/70 to-transparent" />
        {children}
      </div>
    </div>
  )
}

function DialogHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-center justify-between px-6 py-4 border-b border-white/[0.06]', className)}>
      {children}
    </div>
  )
}

function DialogTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn('font-display text-lg font-bold text-white tracking-tight', className)}>{children}</h2>
  )
}

function DialogBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('px-6 py-5 space-y-4 max-h-[80vh] overflow-y-auto column-scroll', className)}>{children}</div>
  )
}

function DialogFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('px-6 py-4 border-t border-white/[0.06] bg-navy-950/30 flex justify-end gap-2', className)}>
      {children}
    </div>
  )
}

function DialogCloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      onClick={onClose}
      className="rounded-xl p-2 text-slate-400 transition-all duration-300 hover:rotate-90 hover:bg-white/[0.06] hover:text-white cursor-pointer"
      aria-label="Fechar"
    >
      <X className="h-4 w-4" />
    </button>
  )
}

export { Dialog, DialogHeader, DialogTitle, DialogBody, DialogFooter, DialogCloseButton }
