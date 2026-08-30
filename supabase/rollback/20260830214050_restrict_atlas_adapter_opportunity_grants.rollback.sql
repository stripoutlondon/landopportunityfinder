begin;

drop policy if exists atlas_adapter_opportunities_browser_deny_all
  on public.atlas_adapter_opportunities;

-- Restore the exact service-role access established by the immediately
-- preceding tenant-scoped opportunity migration.
revoke all on table public.atlas_adapter_opportunities from service_role;
grant select on table public.atlas_adapter_opportunities to service_role;

commit;
