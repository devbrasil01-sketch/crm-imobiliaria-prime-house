-- ============================================================
-- CRM Imobiliária — Supabase Schema
-- Execute this entire file in the Supabase SQL Editor
-- ============================================================

-- ============================================================
-- 1. ENUMS
-- ============================================================
CREATE TYPE role_usuario AS ENUM ('corretor', 'gerente');

CREATE TYPE etapa_lead AS ENUM (
  'novo_lead',
  'primeiro_contato',
  'em_atendimento',
  'proposta_em_andamento',
  'venda_concretizada',
  'lead_descartado'
);

CREATE TYPE fonte_lead AS ENUM ('campanha_ativa', 'repescagem');

-- ============================================================
-- 2. TABELA: profiles
-- ============================================================
CREATE TABLE profiles (
  id         uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome       text NOT NULL,
  email      text NOT NULL,
  role       role_usuario NOT NULL DEFAULT 'corretor',
  created_at timestamp WITH TIME ZONE DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- 3. TABELA: leads
-- ============================================================
CREATE TABLE leads (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome             text NOT NULL,
  telefone         text NOT NULL,
  empreendimento   text NOT NULL,
  fonte            fonte_lead NOT NULL,
  etapa            etapa_lead NOT NULL DEFAULT 'novo_lead',
  etapa_planilha   text,
  proxima_etapa    text,
  status_lead      text DEFAULT 'ativo',
  corretor_id      uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  observacoes      text,
  created_at       timestamp WITH TIME ZONE DEFAULT now(),
  updated_at       timestamp WITH TIME ZONE DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Indexes for performance
CREATE INDEX idx_leads_corretor_id ON leads(corretor_id);
CREATE INDEX idx_leads_etapa ON leads(etapa);
CREATE INDEX idx_leads_updated_at ON leads(updated_at DESC);
CREATE INDEX idx_leads_status_lead ON leads(status_lead);


-- ============================================================
-- 4. HELPER FUNCTION: is_gerente()
-- ============================================================
CREATE OR REPLACE FUNCTION is_gerente()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'gerente'
  );
$$;

-- ============================================================
-- 5. RLS POLICIES: profiles
-- ============================================================

-- Usuário autenticado pode ver seu próprio perfil
CREATE POLICY "profiles_select_own"
  ON profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid() OR is_gerente());

-- Apenas o próprio usuário pode atualizar seu perfil
CREATE POLICY "profiles_update_own"
  ON profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- ============================================================
-- 6. RLS POLICIES: leads
-- ============================================================

-- SELECT: corretor vê apenas os seus; gerente vê todos
CREATE POLICY "leads_select"
  ON leads FOR SELECT
  TO authenticated
  USING (
    corretor_id = auth.uid() OR is_gerente()
  );

-- INSERT: corretor só insere com seu próprio corretor_id; gerente pode qualquer um
CREATE POLICY "leads_insert"
  ON leads FOR INSERT
  TO authenticated
  WITH CHECK (
    corretor_id = auth.uid() OR is_gerente()
  );

-- UPDATE: corretor atualiza apenas seus leads; gerente atualiza qualquer um
CREATE POLICY "leads_update"
  ON leads FOR UPDATE
  TO authenticated
  USING (
    corretor_id = auth.uid() OR is_gerente()
  )
  WITH CHECK (
    corretor_id = auth.uid() OR is_gerente()
  );

-- DELETE: corretor deleta apenas seus leads; gerente deleta qualquer um
CREATE POLICY "leads_delete"
  ON leads FOR DELETE
  TO authenticated
  USING (
    corretor_id = auth.uid() OR is_gerente()
  );

-- ============================================================
-- 7. FUNCTION: Atualiza updated_at automaticamente
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_leads_updated_at
  BEFORE UPDATE ON leads
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- 8. TRIGGER: Cria perfil automaticamente após cadastro
-- ============================================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO profiles (id, nome, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nome', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE((NEW.raw_user_meta_data->>'role')::role_usuario, 'corretor')
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- 9. INSERT permission for profiles (trigger needs it)
-- ============================================================
CREATE POLICY "profiles_insert_own"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (id = auth.uid());
