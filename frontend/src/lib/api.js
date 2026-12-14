// In dev the Vite proxy forwards /api to the local backend.
// In production set VITE_API_URL to the Render service URL (no trailing slash needed).
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

export async function sendMessage(payload) {
  const ctrl = new AbortController()
  // Render's free tier can take ~50s to wake a sleeping service, so allow a generous timeout.
  const timer = setTimeout(() => ctrl.abort(), 75000)
  try {
    const res = await fetch(`${BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
    return data
  } catch (err) {
    if (err.name === 'AbortError') throw new Error('The server took too long to respond. Please try again in a moment.')
    if (err instanceof TypeError) throw new Error('Could not reach the server. Please check your connection or call us directly.')
    throw err
  } finally {
    clearTimeout(timer)
  }
}
