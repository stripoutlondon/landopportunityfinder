begin;

create table public.atlas_adapter_nonces (
  nonce_hash text primary key check (nonce_hash ~ '^[a-f0-9]{64}$'),
  scope_hash text not null check (scope_hash ~ '^[a-f0-9]{64}$'),
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  check (expires_at > created_at)
);

create index atlas_adapter_nonces_expiry_idx
  on public.atlas_adapter_nonces(expires_at);

create table public.atlas_adapter_audit_events (
  id uuid primary key default gen_random_uuid(),
  correlation_id uuid not null,
  outcome text not null check (outcome in ('allowed', 'denied', 'failed')),
  reason_code text not null check (reason_code ~ '^[a-z0-9_]{1,80}$'),
  subject_hash text check (subject_hash is null or subject_hash ~ '^[a-f0-9]{64}$'),
  organisation_id uuid,
  workspace_id uuid,
  entitlement_id uuid,
  entitlement_version bigint,
  occurred_at timestamptz not null default now()
);

create index atlas_adapter_audit_scope_idx
  on public.atlas_adapter_audit_events(
    organisation_id, workspace_id, occurred_at desc
  );
create index atlas_adapter_audit_correlation_idx
  on public.atlas_adapter_audit_events(correlation_id);

alter table public.atlas_adapter_nonces enable row level security;
alter table public.atlas_adapter_audit_events enable row level security;

revoke all on table public.atlas_adapter_nonces
  from public, anon, authenticated;
revoke all on table public.atlas_adapter_audit_events
  from public, anon, authenticated;
grant select, insert, delete on table public.atlas_adapter_nonces
  to service_role;
grant select, insert on table public.atlas_adapter_audit_events
  to service_role;

comment on table public.atlas_adapter_nonces is
  'Hashed, expiring nonces for replay prevention on signed Atlas-to-LOF requests. No token or signing secret is stored.';
comment on table public.atlas_adapter_audit_events is
  'Append-only redacted outcomes for Atlas adapter authentication. Opportunity facts and request bodies are never logged.';

commit;
