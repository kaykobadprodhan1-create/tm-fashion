-- Apply in Supabase SQL Editor before enabling cancellation.
begin;
create or replace function public.tm_reconcile_cancelled_order()
returns trigger language plpgsql security definer set search_path = '' as $$
declare item record;
begin
  if old.status = 'Cancelled' and new.status is distinct from old.status then
    raise exception 'Cancelled orders cannot be reopened';
  end if;
  if new.status = 'Cancelled' and old.status is distinct from new.status then
    if jsonb_typeof(old.items::jsonb) is distinct from 'array' or jsonb_array_length(old.items::jsonb) = 0 then
      raise exception 'Order has no valid stock items';
    end if;
    if exists (select 1 from jsonb_array_elements(old.items::jsonb) x where nullif(x->>'id','') is null or coalesce(x->>'qty','') !~ '^[1-9][0-9]*$') then
      raise exception 'Invalid order item';
    end if;
    for item in select x->>'id' as id, sum((x->>'qty')::integer) as qty from jsonb_array_elements(old.items::jsonb) x group by 1 order by 1 loop
      update public.tm_products set stock = stock + item.qty where id = item.id;
      if not found then raise exception 'Product missing: %', item.id; end if;
    end loop;
  end if;
  return new;
end;
$$;
revoke all on function public.tm_reconcile_cancelled_order() from public, anon, authenticated;
drop trigger if exists tm_reconcile_cancelled_order on public.tm_orders;
create trigger tm_reconcile_cancelled_order before update of status on public.tm_orders for each row execute function public.tm_reconcile_cancelled_order();
create or replace function public.tm_cancel_order(p_id text)
returns boolean language plpgsql security invoker set search_path = '' as $$
begin
  update public.tm_orders set status = 'Cancelled' where id::text = p_id and status <> 'Cancelled';
  if found then return true; end if;
  if exists(select 1 from public.tm_orders where id::text = p_id and status = 'Cancelled') then return false; end if;
  raise exception 'Order unavailable';
end;
$$;
revoke all on function public.tm_cancel_order(text) from public, anon;
grant execute on function public.tm_cancel_order(text) to authenticated;
commit;
