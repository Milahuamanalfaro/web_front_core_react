import api from './svc_api.js'

/**
 * POST /auth/login
 * @param {import('../types/auth.types.js').LoginIn} credenciales
 * @returns {Promise<import('../types/auth.types.js').TokenOut>}
 */
export async function login(credenciales) {
  // Enviamos 'credenciales' directamente, ya que contiene 'numerodni' y 'password'
  const { data } = await api.post('/auth/login', credenciales)
  return data
}