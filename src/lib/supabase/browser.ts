import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !publishableKey) {
  throw new Error("Supabase client configuration is missing.");
}

/** Browser client for public Storage reads and authorized Realtime subscriptions. */
export const supabase = createClient(url, publishableKey);
