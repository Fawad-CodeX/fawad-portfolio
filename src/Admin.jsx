import { useState } from 'react'
import { Button, Card } from './components/ui'
import { call, field } from './api'

const fields = [
  ['title', 'Title'], ['kind', 'Type, e.g. Client work'], ['line', 'One-line description'],
  ['stack', 'Tools, separated by commas'], ['url', 'Live link (https://…)'], ['image', 'Screenshot link (https://…)'],
]

export default function Admin() {
  const [password, setPassword] = useState('')
  const [data, setData] = useState(null)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const run = async (body) => {
    setBusy(true); setNote('')
    try { setData(await call('admin', body, { 'x-admin-password': password })); return true }
    catch (e) { setNote(e.message); return false }
    finally { setBusy(false) }
  }
  const add = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    if (await run({ action: 'add', project: Object.fromEntries(new FormData(form)) })) { form.reset(); setNote('Project added.') }
  }
  const row = 'flex items-start justify-between gap-3 border-t border-line py-3'
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-10">
      <a href="./" className="link text-sm">← Back to site</a>
      <h1 className="mt-4 font-display text-4xl font-extrabold">Admin</h1>
      <p role="status" className="mt-2 text-pop">{note}</p>
      {!data ? (
        <form onSubmit={(e) => { e.preventDefault(); run({}) }} className="mt-4 grid gap-3">
          <input className={field} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" aria-label="Password" autoComplete="current-password" required />
          <Button type="submit" disabled={busy}>Sign in</Button>
        </form>
      ) : (
        <div className="mt-4 grid gap-5">
          <Card className="p-5">
            <h2 className="font-display text-2xl font-bold">Add a project</h2>
            <form onSubmit={add} className="mt-4 grid gap-3">
              {fields.map(([k, label]) => <input key={k} name={k} className={field} placeholder={label} aria-label={label} required={k === 'title' || k === 'line'} />)}
              <textarea name="did" rows={4} className={field} placeholder="What you did, one point per line" aria-label="What you did" />
              <Button type="submit" disabled={busy}>Add project</Button>
            </form>
            {data.projects.map((p) => (
              <div key={p.id} className={row}>
                <span className="min-w-0 break-words">{p.title}</span>
                <Button size="sm" variant="outline" disabled={busy} onClick={() => run({ action: 'remove-project', id: p.id })}>Remove</Button>
              </div>
            ))}
          </Card>
          <Card className="p-5">
            <h2 className="font-display text-2xl font-bold">Messages ({data.messages.length})</h2>
            {data.messages.map((m) => (
              <div key={m.at} className="border-t border-line py-3">
                <p className="break-words font-semibold">{m.name} · <span className="select-all font-normal">{m.email}</span></p>
                <p className="text-xs text-muted">{new Date(m.at).toLocaleString()}</p>
                <p className="mt-2 whitespace-pre-wrap break-words">{m.message}</p>
              </div>
            ))}
          </Card>
          <Card className="p-5">
            <h2 className="font-display text-2xl font-bold">Leaderboard names</h2>
            {data.scores.map((n) => (
              <div key={n} className={row}>
                <span className="min-w-0 break-words">{n}</span>
                <Button size="sm" variant="outline" disabled={busy} onClick={() => run({ action: 'remove-score', name: n })}>Remove</Button>
              </div>
            ))}
          </Card>
        </div>
      )}
    </main>
  )
}
