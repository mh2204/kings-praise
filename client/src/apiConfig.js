const configuredApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const apiOrigin = configuredApiUrl.replace(/\/+$/, '').replace(/\/api$/, '');
const SERVER_URL = /^https?:\/\//i.test(apiOrigin) ? apiOrigin : `https://${apiOrigin}`;
const API_BASE_URL = `${SERVER_URL}/api`;

/**
 * Fetches data from the backend API.
 * Set VITE_API_URL in your .env to point to your Render backend in production.
 * @param {string} endpoint - The resource name (e.g., 'events', 'sermons', 'gallery', 'prayers')
 */
export const fetchContent = async (endpoint) => {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`);
    if (!response.ok) throw new Error(`Failed to fetch ${endpoint}`);
    return response.json();
};

/**
 * Helper to get full image URL correctly in both dev and production.
 */
export const getImageUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    return `${SERVER_URL}${path}`;
};

// ── Authenticated API helpers (for admin & forms) ────────────────────

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
};

/** GET request with auth */
export const apiGet = async (endpoint) => {
    const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
        headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error(`GET /${endpoint} failed: ${res.status}`);
    return res.json();
};

/** POST request with auth */
export const apiPost = async (endpoint, body) => {
    const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(`POST /${endpoint} failed: ${res.status}`);
    return res.json();
};

/** DELETE request with auth */
export const apiDelete = async (endpoint) => {
    const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error(`DELETE /${endpoint} failed: ${res.status}`);
    return res.json();
};

/** PATCH request with auth */
export const apiPatch = async (endpoint, body) => {
    const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(`PATCH /${endpoint} failed: ${res.status}`);
    return res.json();
};

/** Upload a file with auth */
export const apiUpload = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    const res = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: formData
    });
    if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
    return res.json();
};
