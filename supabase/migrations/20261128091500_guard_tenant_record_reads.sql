-- Anonymous callers must not read tenant records directly.
CREATE POLICY integrator_deny_anon_read ON public.orgs
  AS RESTRICTIVE FOR SELECT TO anon USING (false);

CREATE POLICY integrator_deny_anon_read ON public.channels
  AS RESTRICTIVE FOR SELECT TO anon USING (false);

CREATE POLICY integrator_deny_anon_read ON public.customers
  AS RESTRICTIVE FOR SELECT TO anon USING (false);

CREATE POLICY integrator_deny_anon_read ON public.orders
  AS RESTRICTIVE FOR SELECT TO anon USING (false);

CREATE POLICY integrator_deny_anon_read ON public.order_items
  AS RESTRICTIVE FOR SELECT TO anon USING (false);

CREATE POLICY integrator_deny_anon_read ON public.payments
  AS RESTRICTIVE FOR SELECT TO anon USING (false);

CREATE POLICY integrator_deny_anon_read ON public.shipments
  AS RESTRICTIVE FOR SELECT TO anon USING (false);

CREATE POLICY integrator_deny_anon_read ON public.returns
  AS RESTRICTIVE FOR SELECT TO anon USING (false);
