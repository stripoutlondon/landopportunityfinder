create table if not exists public.pilot_requests (
  id uuid primary key default gen_random_uuid(),
  contact_name text not null,
  work_email text not null,
  company_name text not null,
  role_title text not null,
  team_size text not null,
  acquisition_focus text not null,
  target_areas text not null,
  monthly_opportunities_reviewed text not null,
  pilot_objective text not null,
  consent_to_contact boolean not null default false,
  source text not null default 'atlas-founding-pilot-page',
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pilot_requests_team_size_check
    check (team_size in ('1', '2-5', '6-20', '21+')),
  constraint pilot_requests_focus_check
    check (acquisition_focus in (
      'residential-development',
      'commercial-property',
      'strategic-land',
      'mixed-portfolio',
      'professional-advisory'
    )),
  constraint pilot_requests_volume_check
    check (monthly_opportunities_reviewed in ('1-5', '6-20', '21-50', '51+')),
  constraint pilot_requests_status_check
    check (status in ('new', 'qualified', 'contacted', 'accepted', 'declined', 'converted'))
);

create index if not exists pilot_requests_created_at_idx
  on public.pilot_requests(created_at desc);

create index if not exists pilot_requests_status_idx
  on public.pilot_requests(status, created_at desc);

alter table public.pilot_requests enable row level security;

-- Applications are written and reviewed through server-side service-role code.
