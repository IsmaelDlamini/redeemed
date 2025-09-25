export function getApiUrl() {
  // Prefer explicit local override when requested
  const useLocal = import.meta.env.VITE_USE_LOCAL_API === 'true' || import.meta.env.VITE_USE_LOCAL_API === '1';
  const localUrl = import.meta.env.VITE_API_URL_LOCAL;

  // Primary env var
  const primary = import.meta.env.VITE_API_URL;

  // Final fallback
  const defaultUrl = 'https://redeemed-server.vercel.app';

  if (useLocal && localUrl) return localUrl;
  if (primary) return primary;
  return defaultUrl;
}

export default getApiUrl;
