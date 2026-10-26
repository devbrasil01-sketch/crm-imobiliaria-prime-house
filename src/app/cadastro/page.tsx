export const dynamic = 'force-dynamic'

import { CadastroForm } from '@/components/auth/CadastroForm'
import { AuthShell } from '@/components/auth/AuthShell'

export const metadata = {
  title: 'Criar conta — Laysa e Reis Imóveis',
  description: 'Crie sua conta para acessar o CRM da Laysa e Reis Imóveis.',
}

export default function CadastroPage() {
  return (
    <AuthShell title="Criar nova conta" subtitle="Cadastre-se para começar a gerenciar seus atendimentos.">
      <CadastroForm />
    </AuthShell>
  )
}
