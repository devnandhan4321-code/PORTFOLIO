// #new start - tiny REST client with timeout, safe JSON parsing and field errors
const rawBase = (import.meta.env.VITE_API_URL || '').trim();

/** Empty base = same origin (Vite proxy in dev, reverse proxy in production). */
export const API_BASE = rawBase.replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, { status = 0, fields = {} } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fields = fields;
  }
}

function fallbackMessage(status) {
  if (status === 429) return 'Too many messages from this device. Please try again later.';
  if (status === 400) return 'Please check the highlighted fields and try again.';
  if (status >= 500) return 'The server could not accept your message right now.';
  return `The request failed (${status}). Please try again.`;
}

async function request(path, options = {}, timeout = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: controller.signal,
      headers: { Accept: 'application/json', ...options.headers },
    });

    const text = await response.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        // A proxy or debug page can return HTML; never leak raw markup to users.
        data = null;
      }
    }

    if (!response.ok) {
      const fields =
        data && typeof data === 'object' && !Array.isArray(data)
          ? Object.fromEntries(
              Object.entries(data)
                .filter(([key]) => key !== 'detail')
                .map(([key, value]) => [key, Array.isArray(value) ? value.join(' ') : String(value)]),
            )
          : {};
      const detail =
        (data && typeof data.detail === 'string' && data.detail) || fallbackMessage(response.status);
      throw new ApiError(detail, { status: response.status, fields });
    }

    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new ApiError('The request timed out. Please try again.');
    }
    if (error instanceof ApiError) throw error;
    throw new ApiError('The API is unreachable. Check your connection and try again.');
  } finally {
    clearTimeout(timer);
  }
}

export const getProfile = () => request('/api/profile/', {}, 5000);

export const getProjects = () => request('/api/projects/', {}, 5000);

export const getSkills = () => request('/api/skills/', {}, 5000);

export function sendContact(payload) {
  return request(
    '/api/contact/',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    },
    12000,
  );
}
// #new end
