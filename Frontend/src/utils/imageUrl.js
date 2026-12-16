export const DEFAULT_PROPERTY_IMG = '/images/tn_gated_community_plots_1794897580657.jpg';
export const DEFAULT_PORTRAIT_IMG = '/images/client_executive_portrait_1794978948151.jpg';

/**
 * Safely resolves an image URL.
 * Normalizes relative paths, backend upload URLs, data URLs, and static public assets.
 */
export function resolveImgUrl(url, fallback = DEFAULT_PROPERTY_IMG) {
  if (!url || typeof url !== 'string' || !url.trim()) return fallback;
  const clean = url.trim();

  // If already full HTTP/HTTPS URL or Base64 data URL
  if (
    clean.startsWith('http://') ||
    clean.startsWith('https://') ||
    clean.startsWith('data:image/') ||
    clean.startsWith('blob:')
  ) {
    return clean;
  }

  // Normalize /src/assets/images/ to /images/ (served directly from public/)
  if (clean.startsWith('/src/assets/images/')) {
    return clean.replace('/src/assets/images/', '/images/');
  }
  if (clean.startsWith('src/assets/images/')) {
    return '/' + clean.replace('src/assets/images/', 'images/');
  }

  // Handle uploaded images served by backend static middleware
  if (clean.startsWith('/uploads/') || clean.startsWith('uploads/')) {
    const rel = clean.startsWith('/') ? clean : `/${clean}`;
    let backendBase = import.meta.env.VITE_BACKEND_URL;
    if (!backendBase) {
      const apiUrl = import.meta.env.VITE_API_URL || '';
      if (apiUrl.startsWith('http')) {
        backendBase = apiUrl.replace(/\/api\/?$/, '');
      }
    }
    if (!backendBase) {
      backendBase = 'http://localhost:5000';
    }
    return `${backendBase}${rel}`;
  }

  // Handle relative public paths like "images/xyz.jpg"
  if (clean.startsWith('images/')) {
    return `/${clean}`;
  }

  return clean;
}
