-- These tenant records are served after Shopify authentication by the server.
-- Browser reads need a verified tenant mapping before they can be enabled.
CREATE POLICY integrator_server_only_read ON public.orgs
  AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (false);

CREATE POLICY integrator_server_only_read ON public.channels
  AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (false);

CREATE POLICY integrator_server_only_read ON public.customers
  AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (false);

CREATE POLICY integrator_server_only_read ON public.orders
  AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (false);

CREATE POLICY integrator_server_only_read ON public.order_items
  AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (false);

CREATE POLICY integrator_server_only_read ON public.payments
  AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (false);

CREATE POLICY integrator_server_only_read ON public.shipments
  AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (false);

CREATE POLICY integrator_server_only_read ON public.returns
  AS RESTRICTIVE FOR SELECT TO anon, authenticated USING (false);
