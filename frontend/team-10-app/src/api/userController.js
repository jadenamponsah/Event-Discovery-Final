// userController.js
// ─────────────────────────────────────────────────────────────────────────────
// API calls related to the logged-in user profile.
// ─────────────────────────────────────────────────────────────────────────────

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

/**
 * Persist a user profile to the backend.
 * Maps camelCase frontend fields to the API's snake_case body.
 */
export async function saveUser(profile) {
  const body = {
    net_id: profile.netId,
    name: profile.name,
    classes: profile.classes,
    major: profile.major,
    graduation: Number(profile.graduatingYear),
    status: profile.status,
  }

  let response
  try {
    response = await fetch(`${API_BASE_URL}/save-user`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch (err) {
    throw new Error(err.message || 'Network request failed')
  }

  if (!response.ok) {
    let detail = response.statusText || `HTTP ${response.status}`
    try {
      const text = await response.text()
      if (text) {
        try {
          const payload = JSON.parse(text)
          detail =
            payload.message ||
            payload.error ||
            payload.detail ||
            text
        } catch {
          detail = text
        }
      }
    } catch {
      // keep statusText fallback
    }
    throw new Error(`Failed to save user (${response.status}): ${detail}`)
  }

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return response.json()
  }
  return null
}
