const FALLBACK_SITE_URL = 'https://felixplaza.in';

/**
 * Resolves the canonical public origin for metadata, OpenGraph, robots.txt, and sitemap.xml.
 * Supports explicit NEXT_PUBLIC_SITE_URL, automatic Vercel production URLs, or a safe fallback.
 */
export function getSiteUrl(): string {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitUrl && /^https?:\/\//i.test(explicitUrl)) {
    return explicitUrl.replace(/\/+$/, '');
  }

  const vercelProdHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProdHost) {
    const normalized = vercelProdHost.startsWith('http')
      ? vercelProdHost
      : `https://${vercelProdHost}`;
    return normalized.replace(/\/+$/, '');
  }

  const legacyAppUrl = process.env.APP_URL?.trim();
  if (legacyAppUrl && /^https?:\/\//i.test(legacyAppUrl)) {
    return legacyAppUrl.replace(/\/+$/, '');
  }

  return FALLBACK_SITE_URL;
}
