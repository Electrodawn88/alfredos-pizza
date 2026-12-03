-- =========================================================
-- Alfredo's Pizza - Catálogo público
-- =========================================================
-- Permite que visitantes sin sesión (rol anon) lean el catálogo
-- desde /product. Las escrituras siguen restringidas a usuarios
-- autenticados por las políticas existentes.
--
-- Ejecutar en el SQL Editor de Supabase. Es idempotente.

drop policy if exists "products_select_public" on public.products;
create policy "products_select_public"
on public.products for select
to anon
using (true);
