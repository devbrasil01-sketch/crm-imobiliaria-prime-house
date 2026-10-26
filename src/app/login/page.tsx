export const dynamic = 'force-dynamic'

import { LoginForm } from '@/components/auth/LoginForm'
import { AuthShell } from '@/components/auth/AuthShell'

export const metadata = {
  title: 'Login — Laysa e Reis Imóveis',
  description: 'Acesse o CRM de Gestão de Leads da Laysa e Reis Imóveis.',
}

export default function LoginPage() {
  return (
    <AuthShell title="Bem-vindo de volta" subtitle="Entre na sua conta para gerenciar seus leads.">
      <LoginForm />
    </AuthShell>
  )
}
