import { api, redis, limited, text } from './_lib.js'

export default api(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' })
  const b = req.body || {}
  if (b.website) return res.status(200).json({ ok: true }) // hidden field only bots fill in
  const msg = { name: text(b.name, 80), email: text(b.email, 120), message: text(b.message, 2000), at: Date.now() }
  if (!msg.name || !msg.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(msg.email))
    return res.status(400).json({ error: 'Enter your name, a valid email and a message.' })
  if (await limited(req, 'contact', 5, 3600)) return res.status(429).json({ error: 'Too many messages. Try again in an hour.' })
  await redis('LPUSH', 'messages', JSON.stringify(msg))
  await redis('LTRIM', 'messages', 0, 199)

  // Optional email copy. The message is already saved, so a failure here is only logged.
  if (process.env.RESEND_API_KEY) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: 'Portfolio <onboarding@resend.dev>', to: process.env.CONTACT_TO || 'f2023065170@umt.edu.pk',
          reply_to: msg.email, subject: `Portfolio message from ${msg.name}`, text: `${msg.message}\n\n${msg.name} <${msg.email}>`,
        }),
      })
      if (!r.ok) console.error('Email failed', r.status, await r.text())
    } catch (e) { console.error('Email failed', e) }
  }
  res.status(200).json({ ok: true })
})
