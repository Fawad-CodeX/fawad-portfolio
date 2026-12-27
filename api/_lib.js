// Shared helpers for the API. Files starting with "_" are not public routes.
import { createHash, timingSafeEqual } from 'node:crypto'

const url = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const token = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN

// One Redis command over Upstash's REST API.
export async function redis(...command) {
  const r = await fetch(url(), { method: 'POST', headers: { Authorization: `Bearer ${token()}` }, body: JSON.stringify(command) })
  const data = await r.json()
  if (!r.ok || data.error) throw new Error(data.error || 'Database error')
  return data.result
}

export const getProjects = async () => JSON.parse((await redis('GET', 'projects')) || '[]')
export const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

// True when this visitor has made more than `max` calls of this kind in the window.
export async function limited(req, kind, max, seconds) {
  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim()
  const key = `limit:${kind}:${createHash('sha256').update(ip).digest('hex').slice(0, 16)}`
  await redis('SET', key, 0, 'EX', seconds, 'NX')
  return (await redis('INCR', key)) > max
}

export function samePassword(given) {
  const hash = (s) => createHash('sha256').update(String(s)).digest()
  return timingSafeEqual(hash(given), hash(process.env.ADMIN_PASSWORD))
}

export const api = (handler) => async (req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  if (!url() || !token()) return res.status(503).json({ error: 'The database is not connected yet.' })
  try { await handler(req, res) }
  catch (e) { console.error(e); res.status(500).json({ error: 'Something went wrong. Please try again.' }) }
}
