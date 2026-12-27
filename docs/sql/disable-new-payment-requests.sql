-- Apply only after the service owner approves the production cutover
-- and the operator verifies the live policies/role behavior.
-- Preserve all existing rows and SELECT/UPDATE policies. Reject new client
-- requests even from an old cached version of the customer portal.
begin;
create policy "Free access blocks new payment requests"
on public.payment_requests as restrictive
for insert to anon, authenticated with check (false);
commit;
-- Rollback (only if the previous paid flow is deliberately re-enabled):
-- drop policy if exists "Free access blocks new payment requests" on public.payment_requests;
