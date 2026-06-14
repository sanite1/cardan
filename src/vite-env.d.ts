/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Backend API base URL. When set, the admin uses the real API instead of
   *  the in-browser mock. e.g. http://localhost:4000 */
  readonly VITE_API_URL?: string;
  /** Cloudflare Turnstile site key. When set, the contact form shows a CAPTCHA. */
  readonly VITE_TURNSTILE_SITE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
