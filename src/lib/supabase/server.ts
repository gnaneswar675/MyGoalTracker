import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client using the service role key.
 * NEVER import this file in client components.
 * All queries using this client MUST be strictly scoped to the verified Clerk userId.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SECRET_KEY;

  if (
    !url ||
    !serviceRoleKey ||
    url.includes("your-project-id") ||
    serviceRoleKey.includes("your_supabase")
  ) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export async function ensureUserProfile(
  supabase: SupabaseClient,
  userId: string,
  email?: string | null,
  fullName?: string | null
) {
  await supabase.from("user_profiles").upsert(
    {
      id: userId,
      email: email ?? null,
      full_name: fullName ?? null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" }
  );

  await supabase.from("user_preferences").upsert(
    {
      user_id: userId,
    },
    { onConflict: "user_id", ignoreDuplicates: true }
  );
}
