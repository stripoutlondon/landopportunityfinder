begin;

-- Dropping this projection would delete adapter-visible opportunity records.
-- Refuse rollback when any record exists; no customer or synthetic data is removed.
do $$
declare
  has_rows boolean;
begin
  if to_regclass('public.atlas_adapter_opportunities') is not null then
    execute 'select exists (select 1 from public.atlas_adapter_opportunities)'
      into has_rows;
    if has_rows then
      raise exception
        'rollback refused: public.atlas_adapter_opportunities contains records';
    end if;
  end if;
end
$$;

drop table if exists public.atlas_adapter_opportunities;

commit;
