-- ============================================================
-- CRM Imobiliária Prime House — SETUP COMPLETO (banco novo)
-- Cole TODO este arquivo no Supabase > SQL Editor e clique em RUN.
-- Consolida: schema.sql + migration_etapa_status.sql
-- ============================================================

-- ============================================================
-- 1. ENUMS
-- ============================================================
CREATE TYPE public.role_usuario AS ENUM ('corretor', 'gerente');

CREATE TYPE public.etapa_lead AS ENUM (
  'novo_lead',
  'primeiro_contato',
  'em_atendimento',
  'proposta_em_andamento',
  'venda_concretizada',
  'lead_descartado'
);

CREATE TYPE public.fonte_lead AS ENUM ('campanha_ativa', 'repescagem');

-- ============================================================
-- 2. TABELA: profiles (1 linha por usuário do Auth)
-- ============================================================
CREATE TABLE public.profiles (
  id         uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome       text NOT NULL,
  email      text NOT NULL,
  role       public.role_usuario NOT NULL DEFAULT 'corretor',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- 3. TABELA: leads
-- ============================================================
CREATE TABLE public.leads (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome           text NOT NULL,
  telefone       text NOT NULL,
  empreendimento text NOT NULL,
  fonte          public.fonte_lead NOT NULL,
  etapa          public.etapa_lead NOT NULL DEFAULT 'novo_lead',
  etapa_planilha text,
  proxima_etapa  text,
  status_lead    text DEFAULT 'ativo',
  corretor_id    uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  observacoes    text,
  created_at     timestamptz DEFAULT now(),
  updated_at     timestamptz DEFAULT now()
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE INDEX idx_leads_corretor_id ON public.leads(corretor_id);
CREATE INDEX idx_leads_etapa       ON public.leads(etapa);
CREATE INDEX idx_leads_updated_at  ON public.leads(updated_at DESC);
CREATE INDEX idx_leads_created_at  ON public.leads(created_at DESC);
CREATE INDEX idx_leads_status_lead ON public.leads(status_lead);

-- ============================================================
-- 4. FUNÇÃO: is_gerente()
-- ============================================================
CREATE OR REPLACE FUNCTION public.is_gerente()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'gerente'
  );
$$;

-- ============================================================
-- 5. RLS: profiles
-- ============================================================
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid() OR public.is_gerente());

CREATE POLICY "profiles_insert_own"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (id = auth.uid());

CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- ============================================================
-- 6. RLS: leads (corretor vê/edita os seus; gerente vê/edita todos)
-- ============================================================
CREATE POLICY "leads_select"
  ON public.leads FOR SELECT
  TO authenticated
  USING (corretor_id = auth.uid() OR public.is_gerente());

CREATE POLICY "leads_insert"
  ON public.leads FOR INSERT
  TO authenticated
  WITH CHECK (corretor_id = auth.uid() OR public.is_gerente());

CREATE POLICY "leads_update"
  ON public.leads FOR UPDATE
  TO authenticated
  USING (corretor_id = auth.uid() OR public.is_gerente())
  WITH CHECK (corretor_id = auth.uid() OR public.is_gerente());

CREATE POLICY "leads_delete"
  ON public.leads FOR DELETE
  TO authenticated
  USING (corretor_id = auth.uid() OR public.is_gerente());

-- ============================================================
-- 7. TRIGGER: updated_at automático
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_leads_updated_at
  BEFORE UPDATE ON public.leads
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================
-- 8. TRIGGER: cria o profile automaticamente no cadastro
--    (lê "nome" e "role" enviados pelo signUp do app)
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, nome, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nome', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE((NEW.raw_user_meta_data->>'role')::public.role_usuario, 'corretor')
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- 9. PERMISSÕES
-- ============================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.leads TO authenticated;
GRANT SELECT, INSERT ON public.profiles TO authenticated;

-- Segurança: o usuário só pode alterar o próprio NOME,
-- nunca o próprio "role" (impede corretor virar gerente pela API).
GRANT UPDATE (nome) ON public.profiles TO authenticated;

GRANT EXECUTE ON FUNCTION public.is_gerente() TO authenticated;

-- ============================================================
-- FIM ✅
-- ============================================================
