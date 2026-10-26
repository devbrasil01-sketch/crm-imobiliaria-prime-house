export const dynamic = 'force-dynamic'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { DashboardClient } from '@/components/dashboard/DashboardClient'
import type { Lead, Profile } from '@/lib/types'

export const metadata = {
  title: 'Dashboard — Laysa e Reis Imóveis',
  description: 'Gerencie seus leads no board Kanban da Laysa e Reis Imóveis.',
}

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!profile) {
    redirect('/login')
  }

  // Fetch leads (RLS handles visibility based on role)
  const { data: leads } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })

  // Fetch all corretores (only useful data for gerente sidebar)
  let corretores: Profile[] = []
  if (profile.role === 'gerente') {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'corretor')
      .order('nome')
    corretores = data || []
  }

  return (
    <DashboardClient
      profile={profile as Profile}
      initialLeads={(leads as Lead[]) || []}
      corretores={corretores}
    />
  )
}
