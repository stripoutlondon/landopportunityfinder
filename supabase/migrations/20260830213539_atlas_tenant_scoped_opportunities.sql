begin;

create table public.atlas_adapter_opportunities (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null,
  workspace_id uuid not null,
  name text not null check (char_length(name) between 1 and 200),
  address text,
  locality text,
  postcode text,
  latitude double precision,
  longitude double precision,
  area_sqm numeric,
  source_type text not null,
  source_reference text,
  ownership_status text,
  proprietor_name text,
  company_number text,
  company_status text,
  title_number text,
  vacancy_signal integer not null default 0 check (vacancy_signal between 0 and 100),
  planning_signal integer not null default 0 check (planning_signal between 0 and 100),
  access_signal integer not null default 0 check (access_signal between 0 and 100),
  assembly_signal integer not null default 0 check (assembly_signal between 0 and 100),
  constraint_penalty integer not null default 0 check (constraint_penalty between 0 and 100),
  evidence_confidence integer not null default 50 check (evidence_confidence between 0 and 100),
  opportunity_score integer not null default 0 check (opportunity_score between 0 and 100),
  acquisition_route text,
  rationale text,
  status text not null default 'new',
  raw_evidence jsonb not null default '{}'::jsonb check (jsonb_typeof(raw_evidence) = 'object'),
  created_at timestamptz not null default now()
);

create index atlas_adapter_opportunities_tenant_score_idx
  on public.atlas_adapter_opportunities(
    organisation_id,
    workspace_id,
    opportunity_score desc,
    created_at desc
  );

alter table public.atlas_adapter_opportunities enable row level security;

revoke all on table public.atlas_adapter_opportunities
  from public, anon, authenticated;
grant select on table public.atlas_adapter_opportunities to service_role;

comment on table public.atlas_adapter_opportunities is
  'Server-only Atlas adapter opportunity projection. Every row has explicit organisation and workspace ownership; missing tenant ownership is rejected by NOT NULL constraints.';
comment on column public.atlas_adapter_opportunities.organisation_id is
  'Exact organisation UUID required by the signed Atlas adapter scope.';
comment on column public.atlas_adapter_opportunities.workspace_id is
  'Exact workspace UUID required by the signed Atlas adapter scope.';

commit;
