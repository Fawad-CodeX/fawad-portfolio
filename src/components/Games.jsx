import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Button, Card } from './ui'
import Leaderboard from './Leaderboard'

const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
const winner = (b) => lines.find(([x, y, z]) => b[x] && b[x] === b[y] && b[x] === b[z])
const free = (b) => b.flatMap((v, i) => (v ? [] : i))

// The computer wins or blocks when it can, but sometimes plays randomly so you can beat it.
function aiMove(b) {
  const open = free(b)
  const finish = (m) => open.find((i) => winner(b.map((v, j) => (j === i ? m : v))))
  const random = open[Math.floor(Math.random() * open.length)]
  if (Math.random() < 0.25) return random
  return finish('O') ?? finish('X') ?? (b[4] ? random : 4)
}

function TicTacToe() {
  const [b, setB] = useState(Array(9).fill(''))
  const win = winner(b)
  const done = win || !free(b).length
  const xTurn = b.filter(Boolean).length % 2 === 0
  useEffect(() => {
    if (done || xTurn) return
    const t = setTimeout(() => setB((c) => { const m = aiMove(c); return c.map((v, j) => (j === m ? 'O' : v)) }), 450)
    return () => clearTimeout(t)
  }, [b])
  const msg = win ? (b[win[0]] === 'X' ? 'You win!' : 'The computer wins.') : done ? 'Draw.' : xTurn ? 'Your turn (X)' : 'Thinking…'
  return (
    <Card className="p-6">
      <h3 className="font-display text-2xl font-bold">Tic-tac-toe</h3>
      <p className="mt-1 text-muted" role="status">{msg}</p>
      <div className="mx-auto mt-4 grid max-w-[260px] grid-cols-3 gap-2">
        {b.map((v, i) => (
          <motion.button key={i} whileTap={{ scale: 0.9 }} aria-label={`Square ${i + 1} ${v || 'empty'}`}
            disabled={!!v || done || !xTurn} onClick={() => setB(b.map((c, j) => (j === i ? 'X' : c)))}
            className={`aspect-square rounded-xl border font-display text-4xl font-extrabold ${win?.includes(i) ? 'border-pop bg-pop text-onaccent' : 'border-line bg-bg'}`}>
            {v && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-block">{v}</motion.span>}
          </motion.button>
        ))}
      </div>
      <Button variant="outline" size="sm" className="mt-4" onClick={() => setB(Array(9).fill(''))}>New game</Button>
    </Card>
  )
}

function BugSquash({ onRound }) {
  const [time, setTime] = useState(0)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const [bug, setBug] = useState(-1)
  const playing = time > 0
  const jump = () => setBug((o) => (o + 1 + Math.floor(Math.random() * 11)) % 12)
  useEffect(() => { if (!playing && score) onRound(score) }, [playing])
  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setTime((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [playing])
  useEffect(() => {
    if (!playing) { setBug(-1); setBest((h) => Math.max(h, score)); return }
    const t = setTimeout(jump, 900)
    return () => clearTimeout(t)
  }, [bug, playing])
  return (
    <Card className="p-6">
      <h3 className="font-display text-2xl font-bold">Bug squash</h3>
      <p className="mt-1 text-muted">Time {time}s · Score {score} · Best {best}</p>
      <div className="mx-auto mt-4 grid max-w-[320px] grid-cols-4 gap-2">
        {Array.from({ length: 12 }, (_, i) => (
          <button key={i} aria-label={i === bug ? 'Bug' : 'Empty'}
            onPointerDown={() => { if (i === bug && playing) { setScore((s) => s + 1); jump() } }}
            className="aspect-square touch-manipulation rounded-xl border border-line bg-bg text-3xl">
            {i === bug && <motion.span initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} className="inline-block">🐞</motion.span>}
          </button>
        ))}
      </div>
      <Button size="sm" className="mt-4" disabled={playing} onClick={() => { setScore(0); setTime(20); jump(); onRound() }}>
        {playing ? 'Squash them!' : 'Start 20s round'}
      </Button>
    </Card>
  )
}

export default function Games() {
  const [result, setResult] = useState({ score: 0, round: 0 })
  // Called with nothing when a round starts, and with the score when it ends.
  const onRound = (score) => setResult((r) => (score ? { ...r, score } : { score: 0, round: r.round + 1 }))
  return (
    <section id="play" className="mx-auto w-full max-w-6xl px-5 py-20 md:px-10">
      <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl" data-aos="fade-up">Take a break</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <TicTacToe />
        <BugSquash onRound={onRound} />
      </div>
      <Leaderboard {...result} />
    </section>
  )
}
