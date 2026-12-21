export const API_BASE_URL =
  process.env.EXPO_PUBLIC_SUPABASE_FUNCTIONS_URL ??
  'https://api.qflow360.com/queueflow-api/functions/v1';

const MEDIA_PATH_PREFIX = '/queueflow-api/media/';

/**
 * Signage uploads come back as `/queueflow-api/media/...` (relative) or as an absolute URL on an
 * old API host. Native Image/Video players need an absolute URL on the current API host.
 */
export function resolveMediaUrl(url: string | null): string | null {
  if (!url) {
    return url;
  }
  const trimmed = url.trim();
  const mediaIndex = trimmed.indexOf(MEDIA_PATH_PREFIX);
  if (mediaIndex === -1) {
    return trimmed;
  }
  const apiOrigin = API_BASE_URL.match(/^https?:\/\/[^/]+/)?.[0];
  return apiOrigin ? apiOrigin + trimmed.slice(mediaIndex) : trimmed;
}

export const API_ENDPOINTS = {
  publicBranches: '/public-branches',
  publicCounters: '/public-counters',
  publicCounterTokenDisplay: '/public-counter-token-display',
} as const;
