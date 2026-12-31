/**
 * SDK Configuration Types
 */

export interface ScaffaldConfig {
  /**
   * API key for server-side authentication
   * Format: sk_live_... or sk_test_...
   */
  apiKey?: string

  /**
   * OAuth access token for user-facing applications
   */
  accessToken?: string

  /**
   * Supabase JWT token for authenticated users
   * This is automatically extracted from the Supabase session
   *
   * Pass a promise while the session is still being restored: requests wait
   * for it, then go out with the token it resolves to, or without one if it
   * resolves to undefined. A rejection counts as no token.
   */
  supabaseToken?: string | Promise<string | undefined>

  /**
   * Supabase anon key. When set, the SDK sends it as an `apikey` request header
   * on every call. Required whenever the API base sits behind Supabase's Kong
   * gateway (e.g. `<project>.supabase.co/functions/v1/api`), which rejects
   * requests without `apikey` even when Authorization carries a valid JWT.
   * Safe to ship in client bundles — it's the public anon key, not a secret.
   */
  anonKey?: string

  /**
   * Base URL for the Scaffald API
   * @default 'https://api.scaffald.com'
   */
  baseUrl?: string

  /**
   * Maximum number of retry attempts for failed requests
   * @default 3
   */
  maxRetries?: number

  /**
   * Timeout for API requests in milliseconds
   * @default 30000 (30 seconds)
   */
  timeout?: number

  /**
   * Custom headers to include with every request
   */
  headers?: Record<string, string>

  /**
   * Enable debug logging
   * @default false
   */
  debug?: boolean
}

export interface ScaffaldConfigInternal
  extends Required<Omit<ScaffaldConfig, 'apiKey' | 'accessToken' | 'supabaseToken' | 'anonKey'>> {
  apiKey?: string
  accessToken?: string
  supabaseToken?: string | Promise<string | undefined>
  anonKey?: string
}

export const DEFAULT_CONFIG: Omit<ScaffaldConfigInternal, 'apiKey' | 'accessToken'> = {
  baseUrl: 'https://api.scaffald.com',
  maxRetries: 3,
  timeout: 30000,
  headers: {},
  debug: false,
}
