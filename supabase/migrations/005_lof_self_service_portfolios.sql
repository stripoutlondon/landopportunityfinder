BEGIN;

CREATE TABLE public.self_service_opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  public_id text NOT NULL UNIQUE CHECK (
    public_id ~ '^lof_[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$'
  ),
  public_slug text NOT NULL UNIQUE CHECK (
    public_slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*-[a-z0-9]{8}$'
  ),
  workspace_id uuid NOT NULL UNIQUE,
  created_by_subject_id uuid NOT NULL,
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 200),
  address text NOT NULL CHECK (char_length(address) BETWEEN 5 AND 300),
  locality text CHECK (locality IS NULL OR char_length(locality) <= 120),
  postcode text CHECK (postcode IS NULL OR char_length(postcode) <= 16),
  property_type text NOT NULL CHECK (
    property_type IN ('commercial', 'mixed_use', 'land', 'other')
  ),
  private_notes text CHECK (
    private_notes IS NULL OR char_length(private_notes) <= 1200
  ),
  publication_status text NOT NULL DEFAULT 'private' CHECK (
    publication_status IN ('private', 'published', 'withdrawn')
  ),
  public_headline text,
  public_summary text,
  public_locality text,
  public_property_type text,
  published_at timestamptz,
  withdrawn_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (
    (publication_status = 'published' AND public_headline IS NOT NULL
      AND published_at IS NOT NULL AND withdrawn_at IS NULL)
    OR publication_status IN ('private', 'withdrawn')
  )
);

CREATE INDEX self_service_opportunities_public_idx
  ON public.self_service_opportunities(public_slug)
  WHERE publication_status = 'published';

CREATE TABLE public.self_service_opportunity_audit_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL,
  opportunity_id uuid REFERENCES public.self_service_opportunities(id)
    ON DELETE RESTRICT,
  subject_id uuid NOT NULL,
  event_type text NOT NULL CHECK (
    event_type IN ('record_created', 'profile_published', 'profile_withdrawn')
  ),
  occurred_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX self_service_opportunity_audit_workspace_idx
  ON public.self_service_opportunity_audit_events(workspace_id, occurred_at DESC);

CREATE OR REPLACE FUNCTION public.create_self_service_opportunity(
  p_workspace_id uuid,
  p_subject_id uuid,
  p_public_id text,
  p_public_slug text,
  p_name text,
  p_address text,
  p_locality text,
  p_postcode text,
  p_property_type text,
  p_private_notes text
)
RETURNS SETOF public.self_service_opportunities
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_record public.self_service_opportunities%ROWTYPE;
BEGIN
  INSERT INTO public.self_service_opportunities (
    public_id, public_slug, workspace_id, created_by_subject_id,
    name, address, locality, postcode, property_type, private_notes,
    publication_status
  ) VALUES (
    p_public_id, p_public_slug, p_workspace_id, p_subject_id,
    trim(p_name), trim(p_address), nullif(trim(p_locality), ''),
    upper(nullif(trim(p_postcode), '')), p_property_type,
    nullif(trim(p_private_notes), ''), 'private'
  ) RETURNING * INTO v_record;

  INSERT INTO public.self_service_opportunity_audit_events (
    workspace_id, opportunity_id, subject_id, event_type
  ) VALUES (
    p_workspace_id, v_record.id, p_subject_id, 'record_created'
  );
  RETURN NEXT v_record;
END;
$$;

CREATE OR REPLACE FUNCTION public.publish_self_service_opportunity(
  p_workspace_id uuid,
  p_subject_id uuid,
  p_opportunity_id uuid,
  p_include_summary boolean,
  p_include_locality boolean,
  p_include_property_type boolean,
  p_published_at timestamptz
)
RETURNS SETOF public.self_service_opportunities
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_record public.self_service_opportunities%ROWTYPE;
BEGIN
  SELECT * INTO v_record
  FROM public.self_service_opportunities
  WHERE id = p_opportunity_id
    AND workspace_id = p_workspace_id
    AND created_by_subject_id = p_subject_id
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'opportunity not found' USING ERRCODE = 'no_data_found';
  END IF;

  UPDATE public.self_service_opportunities
  SET publication_status = 'published',
      public_headline = name,
      public_summary = CASE WHEN p_include_summary THEN private_notes ELSE NULL END,
      public_locality = CASE WHEN p_include_locality THEN locality ELSE NULL END,
      public_property_type = CASE WHEN p_include_property_type THEN property_type ELSE NULL END,
      published_at = p_published_at,
      withdrawn_at = NULL,
      updated_at = p_published_at
  WHERE id = v_record.id
  RETURNING * INTO v_record;

  INSERT INTO public.self_service_opportunity_audit_events (
    workspace_id, opportunity_id, subject_id, event_type, occurred_at
  ) VALUES (
    p_workspace_id, v_record.id, p_subject_id, 'profile_published', p_published_at
  );
  RETURN NEXT v_record;
END;
$$;

CREATE OR REPLACE FUNCTION public.withdraw_self_service_opportunity(
  p_workspace_id uuid,
  p_subject_id uuid,
  p_opportunity_id uuid,
  p_withdrawn_at timestamptz
)
RETURNS SETOF public.self_service_opportunities
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_record public.self_service_opportunities%ROWTYPE;
BEGIN
  UPDATE public.self_service_opportunities
  SET publication_status = 'withdrawn',
      public_headline = NULL,
      public_summary = NULL,
      public_locality = NULL,
      public_property_type = NULL,
      withdrawn_at = p_withdrawn_at,
      updated_at = p_withdrawn_at
  WHERE id = p_opportunity_id
    AND workspace_id = p_workspace_id
    AND created_by_subject_id = p_subject_id
  RETURNING * INTO v_record;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'opportunity not found' USING ERRCODE = 'no_data_found';
  END IF;

  INSERT INTO public.self_service_opportunity_audit_events (
    workspace_id, opportunity_id, subject_id, event_type, occurred_at
  ) VALUES (
    p_workspace_id, v_record.id, p_subject_id, 'profile_withdrawn', p_withdrawn_at
  );
  RETURN NEXT v_record;
END;
$$;

ALTER TABLE public.self_service_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.self_service_opportunity_audit_events ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.self_service_opportunities FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.self_service_opportunity_audit_events FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.create_self_service_opportunity(
  uuid, uuid, text, text, text, text, text, text, text, text
) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.publish_self_service_opportunity(
  uuid, uuid, uuid, boolean, boolean, boolean, timestamptz
) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.withdraw_self_service_opportunity(
  uuid, uuid, uuid, timestamptz
) FROM PUBLIC, anon, authenticated;

GRANT SELECT, INSERT, UPDATE ON TABLE public.self_service_opportunities TO service_role;
GRANT SELECT, INSERT ON TABLE public.self_service_opportunity_audit_events TO service_role;
GRANT EXECUTE ON FUNCTION public.create_self_service_opportunity(
  uuid, uuid, text, text, text, text, text, text, text, text
) TO service_role;
GRANT EXECUTE ON FUNCTION public.publish_self_service_opportunity(
  uuid, uuid, uuid, boolean, boolean, boolean, timestamptz
) TO service_role;
GRANT EXECUTE ON FUNCTION public.withdraw_self_service_opportunity(
  uuid, uuid, uuid, timestamptz
) TO service_role;

COMMENT ON TABLE public.self_service_opportunities IS
  'Preview-only personal LOF records. The unique workspace constraint transactionally enforces the lifetime one-record allowance.';

COMMIT;
