import Keycloak from 'keycloak-js'

export const keycloak = new Keycloak({
  url: 'http://localhost:8180',
  realm: 'scamshield',
  clientId: 'scamshield-client',
})

export async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (keycloak.authenticated) {
    await keycloak.updateToken(30)
    headers.Authorization = `Bearer ${keycloak.token}`
  }
  const res = await fetch(`/api${path}`, { ...options, headers })
  if (!res.ok) throw new Error(`Error ${res.status}`)
  return res.json()
}