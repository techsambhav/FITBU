"use client";

import { useEffect } from "react";
import { getSupabase } from "@/lib/supabase/client";

/**
 * Initializes the Supabase client on the app shell so a magic-link
 * redirect (which lands here with the session in the URL) is captured,
 * then tidies the URL. No-op when Supabase env is not configured.
 */
export function AuthWatcher() {
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;

    // Creating the client (in getSupabase) already parses the URL for a
    // session via detectSessionInUrl. Once handled, strip the token hash.
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" && typeof window !== "undefined") {
        if (window.location.hash.includes("access_token") || window.location.search.includes("code=")) {
          window.history.replaceState(null, "", window.location.pathname);
        }
      }
    });

    return () => data.subscription.unsubscribe();
  }, []);

  return null;
}
