const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const DIRECT_BACKEND =
  import.meta.env.VITE_BACKEND_URL ||
  (API_BASE.startsWith('http') ? API_BASE.replace(/\/api\/?$/, '') : 'http://localhost:5000');

// In browser context, Vite proxy (/api) forwards to http://localhost:5000.
// PROXY_BASE avoids CORS headers and port mismatches.
const PROXY_BASE = '/api';

/**
 * Safely parse response body as JSON.
 * Avoids "SyntaxError: Unexpected end of JSON input" when response is empty,
 * HTTP 204 No Content, HTML error page (502/504), or connection dropped.
 */
async function parseResponseBody(res) {
  try {
    const text = await res.text();
    if (!text || !text.trim()) {
      return {};
    }
    try {
      return JSON.parse(text);
    } catch {
      // Non-JSON response (e.g. HTML error page or raw string)
      return { message: text.length < 200 ? text : `Server returned status ${res.status}` };
    }
  } catch (err) {
    return { message: err.message || `HTTP ${res.status}` };
  }
}

const request = async (url, options = {}) => {
  const execute = async (endpoint) => {
    // Destructure headers out of options so we can merge them properly.
    const { headers: optHeaders = {}, ...restOptions } = options;
    const res = await fetch(endpoint, {
      headers: { 'Content-Type': 'application/json', ...optHeaders },
      ...restOptions,
    });
    const data = await parseResponseBody(res);
    if (!res.ok) {
      const err = new Error(data.message || `Server error (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  };

  try {
    // 1. Try direct backend first
    return await execute(`${API_BASE}${url}`);
  } catch (err) {
    // If the server answered with an HTTP error code (like 401, 400, 404, 500, 503),
    // throw that real error immediately instead of falling back to offline proxy
    if (err.status) {
      throw err;
    }

    // 2. Only fallback to Vite local proxy if API_BASE is NOT a remote HTTPS URL
    const isRemote = API_BASE.startsWith('https://');
    if (!isRemote) {
      try {
        return await execute(`${PROXY_BASE}${url}`);
      } catch (fallbackErr) {
        if (fallbackErr.status) {
          throw fallbackErr;
        }
      }
    }

    const isConnectionError =
      err.message?.includes('Failed to fetch') ||
      err.message?.includes('NetworkError');

    if (isConnectionError) {
      throw new Error('Backend server is unreachable. Please check your internet connection or Vercel deployment.');
    }
    throw new Error(err.message || 'Network request failed');
  }
};

const authRequest = async (url, method, body, token) =>
  request(url, {
    method,
    headers: { Authorization: `Bearer ${token}` },
    body: body ? JSON.stringify(body) : undefined,
  });

export const api = {
  // ── Public ───────────────────────────────────────────────────────────────
  async getProperties(filters = {}) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v && v !== 'All') params.append(k, v);
    });
    return request(`/properties?${params.toString()}`);
  },

  async getFeaturedProperties() {
    return request('/properties/featured');
  },

  async getPropertyById(id) {
    return request(`/properties/${id}`);
  },

  async getTestimonials() {
    return request('/testimonials');
  },

  async getGalleryItems(category) {
    const params = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    return request(`/gallery${params}`);
  },

  // ── Auth ─────────────────────────────────────────────────────────────────
  async login(email, password) {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  async getMe(token) {
    return request('/auth/me', { headers: { Authorization: `Bearer ${token}` } });
  },

  // ── Admin: Properties ─────────────────────────────────────────────────────
  async createProperty(data, token)      { return authRequest('/properties',         'POST',   data, token); },
  async updateProperty(id, data, token)  { return authRequest(`/properties/${id}`,   'PUT',    data, token); },
  async deleteProperty(id, token)        { return authRequest(`/properties/${id}`,   'DELETE', null, token); },
  async clearProperties(token)           { return authRequest('/properties/all/clear','DELETE', null, token); },

  // ── Admin: Testimonials ───────────────────────────────────────────────────
  async createTestimonial(data, token)   { return authRequest('/testimonials',           'POST',   data, token); },
  async updateTestimonial(id, data, tok) { return authRequest(`/testimonials/${id}`,     'PUT',    data, tok);  },
  async deleteTestimonial(id, token)     { return authRequest(`/testimonials/${id}`,     'DELETE', null, token);},
  async clearTestimonials(token)         { return authRequest('/testimonials/all/clear', 'DELETE', null, token); },

  // ── Admin: Gallery ────────────────────────────────────────────────────────
  async createGalleryItem(data, token)   { return authRequest('/gallery',           'POST',   data, token); },
  async updateGalleryItem(id, data, tok) { return authRequest(`/gallery/${id}`,     'PUT',    data, tok);  },
  async deleteGalleryItem(id, token)     { return authRequest(`/gallery/${id}`,     'DELETE', null, token);},
  async clearGalleryItems(token)         { return authRequest('/gallery/all/clear', 'DELETE', null, token); },

  // ── Multer Image Upload ── Always talk directly to backend (bypass Vite proxy)
  // This prevents 502 Bad Gateway caused by nodemon restart momentarily dropping port 5000
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);

    const tryUpload = async (endpoint) => {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        // Do NOT set Content-Type — browser sets it with boundary automatically
      });
      const data = await parseResponseBody(res);
      if (!res.ok) throw new Error(data.message || `Upload failed (HTTP ${res.status})`);
      return data;
    };

    // Try direct backend first (avoids Vite proxy 502 during nodemon restart)
    try {
      return await tryUpload(`${DIRECT_BACKEND}/api/upload`);
    } catch (err) {
      // Fallback to Vite proxy
      try {
        return await tryUpload('/api/upload');
      } catch (fallbackErr) {
        const isConn =
          err.message?.includes('Failed to fetch') ||
          fallbackErr.message?.includes('Failed to fetch');
        if (isConn) {
          throw new Error('Cannot connect to backend on port 5000. Make sure backend is running.');
        }
        throw new Error(fallbackErr.message || err.message || 'Image upload failed');
      }
    }
  },

  async uploadMultipleImages(fileList) {
    const formData = new FormData();
    Array.from(fileList).forEach((file) => formData.append('images', file));

    const tryUpload = async (endpoint) => {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });
      const data = await parseResponseBody(res);
      if (!res.ok) throw new Error(data.message || `Upload failed (HTTP ${res.status})`);
      return data;
    };

    // Try direct backend first (avoids Vite proxy 502)
    try {
      return await tryUpload(`${DIRECT_BACKEND}/api/upload/multiple`);
    } catch (err) {
      try {
        return await tryUpload('/api/upload/multiple');
      } catch (fallbackErr) {
        const isConn =
          err.message?.includes('Failed to fetch') ||
          fallbackErr.message?.includes('Failed to fetch');
        if (isConn) {
          throw new Error('Cannot connect to backend on port 5000. Make sure backend is running.');
        }
        throw new Error(fallbackErr.message || err.message || 'Multiple upload failed');
      }
    }
  },
};
