-- ============================================================
-- MIGRATION: Adicionar campos Etapa Planilha, Próxima Etapa e Status
-- Execute este SQL no Supabase SQL Editor
-- ============================================================

ALTER TABLE leads
  ADD COLUMN IF NOT EXISTS etapa_planilha TEXT,
  ADD COLUMN IF NOT EXISTS proxima_etapa  TEXT,
  ADD COLUMN IF NOT EXISTS status_lead    TEXT DEFAULT 'ativo';

-- Index para consultas por status
CREATE INDEX IF NOT EXISTS idx_leads_status_lead ON leads(status_lead);
