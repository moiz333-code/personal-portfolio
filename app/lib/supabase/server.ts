"use server";

import { createServerClient, type CookieOptions, createBrowserClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export default async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  
}

/// Admin client with service role key (for operations that need to bypass RLS)
export async function createSupabaseAdminClient() {
  
}
