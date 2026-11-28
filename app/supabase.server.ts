import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client for the business-data backend (orders, products,
 * inventory, etc.). This module is configured with the SERVICE-ROLE key, which
 * bypasses Row Level Security — it must NEVER be imported into client/browser
 * code. The `.server.ts` suffix enforces this: React Router will throw a build
 * error if any client module imports it.
 *
 * RLS hardening is intentionally deferred (see docs/PROJECT_ARCHITECTURE.md
 * §3). Because the service role bypasses RLS, tenant isolation is enforced in
 * application code via `app/lib/orgScopedClient.server.ts` — always go through
 * that helper for per-tenant tables instead of querying `supabase` directly.
 */

let client: SupabaseClient | undefined;

export function hasBackendConfiguration(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function getSupabase(): SupabaseClient {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Response("The store connection is temporarily unavailable.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  client ??= createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
