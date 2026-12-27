import { useEffect, useState } from 'react'
import { Button, Card } from './ui'
import { call, field } from '../api'

export default function Leaderboard({ score, round }) {
  const [rows, setRows] = useState(null)
  const [name, setName] = useState('')
  const [savedRound, setSavedRound] = useState(0)
  const [note, setNote] = useState('')
  useEffect(() => { call('scores').then((d) => setRows(d.scores)).catch(() => setRows(null)) }, [])
  useEffect(() => setNote(''), [round])
  if (!rows) return null // hidden until the database is connected
  const save = async (e) => {
    e.preventDefault()
    try {
      setRows((await call('scores', { name, score })).scores)
      setSavedRound(round); setNote('Saved.')
    } catch (err) { setNote(err.message) }
  }
  return (
    <Card className="mt-5 p-6">
      <h3 className="font-display text-2xl font-bold">Bug squash leaderboard</h3>
      {score > 0 && savedRound !== round && (
        <form onSubmit={save} className="mt-4 flex max-w-md gap-2">
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Name for the leaderboard" maxLength={16} required />
          <Button type="submit" className="h-auto shrink-0">Save {score}</Button>
        </form>
      )}
      <p role="status" className="mt-2 text-sm text-muted">{note}</p>
      {rows.length ? (
        <ol className="mt-2">
          {rows.map((r, i) => (
            <li key={r.name} className="flex gap-3 border-t border-line py-2">
              <span className="w-6 font-mono text-muted">{i + 1}</span><span className="min-w-0 flex-1 break-words">{r.name}</span><b>{r.score}</b>
            </li>
          ))}
        </ol>
      ) : <p className="mt-2 text-muted">No scores yet. Play a round and be first.</p>}
    </Card>
  )
}
