'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { toast } from 'sonner'
import { UserPlus, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import type { RoleUsuario } from '@/lib/types'

const ROLE_OPTIONS = [
  { value: 'corretor', label: '🏠 Corretor' },
  { value: 'gerente', label: '👔 Gerente' },
]

export function CadastroForm() {
  const router = useRouter()
  const supabase = createClient()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<RoleUsuario>('corretor')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!nome || !email || !password || !role) {
      toast.error('Preencha todos os campos.')
      return
    }
    if (password.length < 6) {
      toast.error('A senha deve ter pelo menos 6 caracteres.')
      return
    }
    setLoading(true)
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { nome, role },
      },
    })
    if (error) {
      toast.error(error.message || 'Erro ao criar conta. Tente novamente.')
    } else {
      toast.success('Conta criada com sucesso! Fazendo login...')
      // Sign in right after signup (email confirmation disabled)
      const { error: loginError } = await supabase.auth.signInWithPassword({ email, password })
      if (!loginError) {
        router.push('/dashboard')
        router.refresh()
      } else {
        router.push('/login')
      }
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="nome">Nome completo</Label>
        <Input
          id="nome"
          type="text"
          placeholder="João Silva"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          autoComplete="name"
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email-cad">Email</Label>
        <Input
          id="email-cad"
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password-cad">Senha</Label>
        <div className="relative">
          <Input
            id="password-cad"
            type={showPassword ? 'text' : 'password'}
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
            className="pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-gold-300 transition-colors cursor-pointer"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="role-select">Papel</Label>
        <Select
          value={role}
          onValueChange={(v) => setRole(v as RoleUsuario)}
          options={ROLE_OPTIONS}
          placeholder="Selecione seu papel"
        />
      </div>

      <Button type="submit" variant="gold" size="lg" className="w-full mt-2" disabled={loading} id="btn-criar-conta">
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy-900 border-t-transparent" />
            Criando conta...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <UserPlus className="h-4 w-4" />
            Criar conta
          </span>
        )}
      </Button>

      <p className="text-center text-sm text-slate-400 pt-1">
        Já tem conta?{' '}
        <Link
          href="/login"
          className="text-gold-300 font-semibold hover:text-gold-200 underline-offset-4 hover:underline transition-colors"
        >
          Fazer login
        </Link>
      </p>
    </form>
  )
}
