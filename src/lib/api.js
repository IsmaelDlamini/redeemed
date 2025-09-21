export function getApiUrl() {
  const useLocal = import.meta.env.VITE_USE_LOCAL_API === 'true' || import.meta.env.VITE_USE_LOCAL_API === '1';
  if (useLocal && import.meta.env.VITE_API_URL_LOCAL) return import.meta.env.VITE_API_URL_LOCAL;
  return import.meta.env.VITE_API_URL;
}

export default getApiUrl;
