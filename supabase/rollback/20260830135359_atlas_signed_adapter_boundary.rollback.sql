begin;

-- These tables contain replay-prevention and redacted security evidence.
-- Refuse rollback if any post-migration evidence exists rather than deleting it.
do $$
declare
  has_rows boolean;
begin
  if to_regclass('public.atlas_adapter_nonces') is not null then
    execute 'select exists (select 1 from public.atlas_adapter_nonces)'
      into has_rows;
    if has_rows then
      raise exception
        'rollback refused: public.atlas_adapter_nonces contains security evidence';
    end if;
  end if;

  if to_regclass('public.atlas_adapter_audit_events') is not null then
    execute 'select exists (select 1 from public.atlas_adapter_audit_events)'
      into has_rows;
    if has_rows then
      raise exception
        'rollback refused: public.atlas_adapter_audit_events contains security evidence';
    end if;
  end if;
end
$$;

drop table if exists public.atlas_adapter_audit_events;
drop table if exists public.atlas_adapter_nonces;

commit;
