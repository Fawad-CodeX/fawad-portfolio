import { api, redis, limited, samePassword, getProjects, text } from './_lib.js'

const link = (v) => { const s = text(v, 500); return /^https?:\/\//i.test(s) ? s : '' }
const list = (v, sep, max) => text(v, 1500).split(sep).map((s) => s.trim()).filter(Boolean).slice(0, max)

export default api(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' })
  if (!process.env.ADMIN_PASSWORD) return res.status(503).json({ error: 'Set ADMIN_PASSWORD in Vercel first.' })
  if (!samePassword(req.headers['x-admin-password'] || '')) {
    if (await limited(req, 'login', 10, 900)) return res.status(429).json({ error: 'Too many wrong passwords. Wait 15 minutes.' })
    return res.status(401).json({ error: 'Wrong password.' })
  }
  const b = req.body || {}
  if (b.action === 'add') {
    const p = b.project || {}
    const item = {
      id: `custom-${Date.now()}`, title: text(p.title, 80), kind: text(p.kind, 40) || 'Project', line: text(p.line, 240),
      stack: list(p.stack, ',', 8), did: list(p.did, '\n', 8), url: link(p.url), image: link(p.image),
    }
    if (!item.title || !item.line) return res.status(400).json({ error: 'A project needs a title and a short description.' })
    const all = await getProjects()
    if (all.length >= 30) return res.status(400).json({ error: 'Remove a project before adding more.' })
    await redis('SET', 'projects', JSON.stringify([...all, item]))
  } else if (b.action === 'remove-project') {
    await redis('SET', 'projects', JSON.stringify((await getProjects()).filter((p) => p.id !== b.id)))
  } else if (b.action === 'remove-score') {
    await redis('ZREM', 'scores', String(b.name))
  }
  const messages = (await redis('LRANGE', 'messages', 0, 199)).map((m) => JSON.parse(m))
  const scores = await redis('ZRANGE', 'scores', 0, 49, 'REV')
  res.status(200).json({ projects: await getProjects(), messages, scores })
})
