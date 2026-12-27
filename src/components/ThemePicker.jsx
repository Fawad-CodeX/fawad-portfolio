import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const themes = [
  { id: 'sky', name: 'Sky', bg: '#f5f9ff', dot: '#3552cc' },
  { id: 'mint', name: 'Mint', bg: '#f2fbf6', dot: '#0b7356' },
  { id: 'peach', name: 'Peach', bg: '#fff7f1', dot: '#b83c0a' },
  { id: 'lavender', name: 'Lavender', bg: '#f9f6ff', dot: '#6236d0' },
  { id: 'dark', name: 'Dark', bg: '#0c0e24', dot: '#8b96ff' },
]
const Swatch = ({ t }) => (
  <span className="inline-block h-5 w-5 rounded-full border border-line" style={{ background: `linear-gradient(135deg, ${t.bg} 50%, ${t.dot} 50%)` }} />
)
const saved = () => { try { return localStorage.getItem('palette') } catch { return null } }

export default function ThemePicker() {
  const [id, setId] = useState(() => themes.find((t) => t.id === saved())?.id ?? 'sky')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.documentElement.dataset.palette = id
    try { localStorage.setItem('palette', id) } catch {}
  }, [id])
  return (
    <div className="relative" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button onClick={(e) => { e.currentTarget.focus(); setOpen(!open) }} aria-label="Change colour theme" aria-expanded={open}
        className="flex h-9 items-center gap-2 rounded-full border border-line px-2 text-sm font-medium">
        <Swatch t={themes.find((t) => t.id === id)} /><span className="hidden md:inline">Theme</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="absolute right-0 top-11 w-40 rounded-2xl border border-line bg-card p-2 shadow-lg">
            {themes.map((t) => (
              <button key={t.id} aria-pressed={t.id === id} onClick={(e) => { e.currentTarget.focus(); setId(t.id); setOpen(false) }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm ${t.id === id ? 'bg-bg font-semibold' : ''}`}>
                <Swatch t={t} />{t.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
