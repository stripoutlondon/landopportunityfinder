begin;

revoke all on table public.atlas_adapter_opportunities from service_role;
grant select on table public.atlas_adapter_opportunities to service_role;

create policy atlas_adapter_opportunities_browser_deny_all
  on public.atlas_adapter_opportunities
  for all
  to anon, authenticated
  using (false)
  with check (false);

commit;
