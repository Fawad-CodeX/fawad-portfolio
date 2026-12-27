import { api, redis, limited, text } from './_lib.js'

async function top() {
  const flat = await redis('ZRANGE', 'scores', 0, 9, 'REV', 'WITHSCORES')
  const out = []
  for (let i = 0; i < flat.length; i += 2) out.push({ name: flat[i], score: Number(flat[i + 1]) })
  return out
}

export default api(async (req, res) => {
  if (req.method === 'POST') {
    const name = text(req.body?.name, 16)
    const score = req.body?.score
    // A 20 second round cannot realistically pass 60.
    if (!name || !Number.isInteger(score) || score < 1 || score > 60) return res.status(400).json({ error: 'Enter a name after playing a round.' })
    if (await limited(req, 'score', 20, 3600)) return res.status(429).json({ error: 'Too many scores. Try again later.' })
    await redis('ZADD', 'scores', 'GT', score, name) // keeps each name's best
  } else if (req.method !== 'GET') return res.status(405).json({ error: 'Use GET or POST.' })
  res.status(200).json({ scores: await top() })
})
