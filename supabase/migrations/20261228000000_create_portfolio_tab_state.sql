CREATE TABLE IF NOT EXISTS public.portfolio_tab_state (
  id TEXT PRIMARY KEY,
  state JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.portfolio_tab_state ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Portfolio tab state is publicly readable"
  ON public.portfolio_tab_state;
CREATE POLICY "Portfolio tab state is publicly readable"
  ON public.portfolio_tab_state
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Portfolio tab state is publicly writable"
  ON public.portfolio_tab_state;
CREATE POLICY "Portfolio tab state is publicly writable"
  ON public.portfolio_tab_state
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Portfolio tab state is publicly editable"
  ON public.portfolio_tab_state;
CREATE POLICY "Portfolio tab state is publicly editable"
  ON public.portfolio_tab_state
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

GRANT SELECT, INSERT, UPDATE ON public.portfolio_tab_state TO anon, authenticated;
