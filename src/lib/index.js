/**
 * Third-party library initializations and clients for Vitz.ai.
 * E.g., analytics engines, databases, or REST fetch wrappers.
 */

/**
 * Enterprise client fetch helper to centralize error handling and absolute URL resolution.
 */
export async function apiFetch(endpoint, options = {}) {
  const defaultHeaders = {
    "Content-Type": "application/json",
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  // Safe error wrapper
  try {
    const response = await fetch(endpoint, config);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API fetch failed with status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`[API Fetch Error] ${endpoint}:`, error);
    throw error;
  }
}
