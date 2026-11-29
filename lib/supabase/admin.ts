import "server-only";

import { createClient } from "@supabase/supabase-js";

/**
 * Creates a Supabase client with Auth Admin privileges.
 *
 * This client bypasses RLS and must only be created after the caller has
 * already been authenticated and authorized with the normal cookie-based
 * client. Keeping it in a server-only module prevents accidental imports
 * into browser bundles.
 */
export function createAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !secretKey) {
    throw new Error("Supabase Admin Auth is not configured.");
  }

  return createClient(supabaseUrl, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}
