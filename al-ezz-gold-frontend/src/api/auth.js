const BASE = 'http://localhost:8080/api'

export async function loginRequest(email, password) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Login failed')
  return data // { token, email, role }
}

export function authHeaders(token) {
  return { Authorization: `Bearer ${token}` }
}
