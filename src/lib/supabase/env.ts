export type SupabasePublicEnvironment = {
  url: string;
  publishableKey: string;
};

/**
 * Validate the public Supabase settings only when a client is requested, so
 * builds and pages that do not use Supabase remain usable without credentials.
 */
export function getSupabasePublicEnvironment(): SupabasePublicEnvironment {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url) {
    throw new Error("Missing required environment variable: NEXT_PUBLIC_SUPABASE_URL");
  }

  if (!publishableKey) {
    throw new Error("Missing required environment variable: NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must be a valid URL");
  }

  const isLocalHttp = parsedUrl.protocol === "http:" && ["localhost", "127.0.0.1"].includes(parsedUrl.hostname);
  if (parsedUrl.protocol !== "https:" && !isLocalHttp) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must use HTTPS except for a local development URL");
  }

  // supabase-js constructs /auth/v1, /rest/v1, and /storage/v1 endpoints from
  // this base. Accept only an origin with an optional trailing slash so a
  // configured API path cannot be duplicated into those endpoint URLs.
  if (parsedUrl.pathname !== "/" || parsedUrl.search || parsedUrl.hash || url !== url.trim()) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must be the root project URL without a path, query, or fragment");
  }

  return { url, publishableKey };
}
