import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll, useReducedMotion, MotionConfig } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AOS from 'aos'
import { profile, projects, skills, journey } from './data'
import { Button, Badge, Card, cn } from './components/ui'
import Scene from './components/Scene'
import Orbit from './components/Orbit'
import Games from './components/Games'
import ThemePicker from './components/ThemePicker'
import ContactForm from './components/ContactForm'
import { call } from './api'

gsap.registerPlugin(ScrollTrigger)

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const wrap = 'mx-auto w-full max-w-6xl px-5 md:px-10'
const h2 = 'font-display text-4xl font-extrabold tracking-tight md:text-6xl'

// Motion: button that is pulled toward the cursor.
function Magnetic({ children }) {
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  return (
    <motion.span style={{ x, y }} className="inline-block"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.3)
        y.set((e.clientY - r.top - r.height / 2) * 0.4)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}>
      {children}
    </motion.span>
  )
}

// SVG: a different line drawing for each project.
function Art({ i }) {
  const shapes = [
    'M20 90 L70 40 L120 75 L170 25 L220 60 L280 20',
    'M40 100 V40 H110 V100 M130 100 V20 H200 V100 M220 100 V60 H280 V100',
    'M30 25 H60 L85 85 H230 L260 40 H70 M100 105 a7 7 0 1 0 .1 0 M215 105 a7 7 0 1 0 .1 0',
    'M70 40 H230 Q290 40 270 90 Q250 120 210 85 H90 Q50 120 30 90 Q10 40 70 40 M75 55 V75 M65 65 H85 M225 60 h.1 M210 72 h.1',
    'M60 20 H240 V100 H60 Z M60 40 H240 M105 70 L135 88 L200 52',
    'M40 30 H260 V100 H40 Z M40 30 L70 10 H290 L260 30 M135 50 L180 65 L135 82 Z',
  ]
  return (
    <svg viewBox="0 0 300 120" className="art h-28 w-full md:h-36" aria-hidden="true">
      <path d={shapes[i]} pathLength="1" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Real screenshot when there is one; the line drawing if it cannot load.
function Visual({ p, i }) {
  const [bad, setBad] = useState(false)
  if ((!p.shot && !p.image) || bad) return <Art i={i % 6} />
  return <img src={p.image || `shots/${p.id}.png`} alt={`${p.title} screenshot`} loading="lazy" onError={() => setBad(true)}
    onLoad={() => ScrollTrigger.refresh()}
    className={cn('w-full rounded-lg border border-line object-cover object-top', p.id === 'fawry' ? 'aspect-[3/1]' : 'aspect-video')} />
}

function Loader({ done }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const o = { v: 0 }
    const t = gsap.to(o, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => setN(Math.round(o.v)), onComplete: done })
    return () => t.kill()
  }, [])
  return (
    <motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-bg"
      exit={{ y: '-100%' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
      <Orbit className="h-24 w-24" />
      <p className="font-mono text-sm text-muted" role="status">{n}%</p>
    </motion.div>
  )
}

// Page transition: a case study slides over the page.
function Project({ p, i, close }) {
  const ref = useRef(null)
  useEffect(() => {
    const before = document.activeElement
    document.documentElement.style.overflow = 'hidden'
    ref.current.focus()
    const key = (e) => e.key === 'Escape' && close()
    addEventListener('keydown', key)
    return () => { document.documentElement.style.overflow = ''; removeEventListener('keydown', key); before?.focus?.() }
  }, [])
  return (
    <motion.div role="dialog" aria-modal="true" aria-label={p.title} className="fixed inset-0 z-40 overflow-y-auto bg-bg"
      initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}>
      <div className={cn(wrap, 'py-8')}>
        <Button ref={ref} variant="outline" size="sm" onClick={close}>← Back to work</Button>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="max-w-3xl pt-12">
          <p className="font-mono text-sm text-accent">{p.kind}</p>
          <h3 className={cn(h2, 'mt-3')}>{p.title}</h3>
          <p className="mt-5 text-lg text-muted md:text-xl">{p.line}</p>
          <div className="my-8"><Visual p={p} i={i} /></div>
          <ul className="space-y-3">
            {p.did.map((d) => <li key={d} className="border-t border-line pt-3">{d}</li>)}
          </ul>
          {p.url && <Button asChild className="mt-8"><a href={p.url} target="_blank" rel="noreferrer">Visit live site ↗</a></Button>}
          <div className="mt-8 flex flex-wrap gap-2">{p.stack.map((s) => <Badge key={s}>{s}</Badge>)}</div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function App() {
  const reduce = useReducedMotion()
  const [loading, setLoading] = useState(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [open, setOpen] = useState(null)
  const [tab, setTab] = useState('All')
  const [copied, setCopied] = useState('Copy email')
  const root = useRef(null)
  const { scrollYProgress } = useScroll()
  const [added, setAdded] = useState([]) // projects added on the admin page
  const all = [...projects, ...added]
  useEffect(() => { call('projects').then((d) => setAdded(d.projects)).catch(() => {}) }, [])
  useEffect(() => { ScrollTrigger.refresh() }, [added])
  const list = tab === 'All' ? Object.values(skills).flat() : skills[tab]

  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 40, disable: reduce })
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to('.hero-name', { yPercent: 35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
      gsap.fromTo('.journey-line', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.journey', start: 'top 70%', end: 'bottom 60%', scrub: true } })
    })
    // Pinned sideways gallery on large screens only; phones get a normal stacked list.
    mm.add('(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)', () => {
      const track = root.current.querySelector('.track')
      const dist = () => track.scrollWidth - track.parentElement.clientWidth
      gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.work', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } })
    })
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => mm.revert()
  }, [])

  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied('Copied') }
    catch { setCopied('Select the address above') }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root}>
        <AnimatePresence>{loading && <Loader done={() => setLoading(false)} />}</AnimatePresence>
        <motion.div className="progress fixed left-0 right-0 z-30 h-1 origin-left bg-pop" style={{ scaleX: scrollYProgress }} />

        <nav className="sticky-nav sticky z-20 border-b border-line bg-bg">
          <div className={cn(wrap, 'flex h-14 items-center justify-between')}>
            <button onClick={() => go('top')} className="font-display text-xl font-extrabold">{profile.name}<span className="text-pop">.</span></button>
            <div className="flex items-center gap-3 md:gap-8">
              {['work', 'play', 'skills', 'contact'].map((s) => (
                <button key={s} onClick={() => go(s)} className="link text-sm font-medium capitalize">{s}</button>
              ))}
              <ThemePicker />
            </div>
          </div>
        </nav>

        <header id="top" className="hero relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[340px] md:left-[35%] md:h-full"><Scene /></div>
          <div className={cn(wrap, 'relative flex min-h-[640px] flex-col justify-end pb-14 pt-[22rem] md:justify-center md:pt-24')}>
            <p className="font-mono text-sm text-accent">{profile.role} · Lahore</p>
            <h1 className="hero-name font-display text-[25vw] font-extrabold leading-[0.85] tracking-tighter md:text-[13rem]">
              {[...profile.name].map((c, i) => (
                <motion.span key={i} className="inline-block transition-colors duration-300 hover:text-accent" initial={false} animate={loading ? { y: 80, opacity: 0 } : { y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.07, type: 'spring', stiffness: 140, damping: 14 }}
                  whileHover={{ y: -14 }}>{c}</motion.span>
              ))}
            </h1>
            <p className="mt-6 max-w-md text-lg md:text-xl">I build full-stack and AI products, and I care how they feel to use.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic><Button onClick={() => go('work')}>See my work</Button></Magnetic>
              <Magnetic><Button variant="outline" onClick={() => go('contact')}>Get in touch</Button></Magnetic>
            </div>
          </div>
        </header>

        <div className="overflow-hidden border-y border-line bg-accent py-3 text-onaccent" aria-hidden="true">
          <div className="marquee flex w-max font-display text-2xl font-bold">
            {[0, 1].map((k) => (
              <span key={k} className="flex shrink-0">
                {['ASP.NET Core', 'React', 'FastAPI', 'PostgreSQL', 'Machine learning', 'Interface design'].map((w) => <span key={w} className="px-6">{w} ✦</span>)}
              </span>
            ))}
          </div>
        </div>

        <section id="work" className="work overflow-hidden py-16 lg:flex lg:min-h-screen lg:flex-col lg:justify-center">
          <div className={wrap}>
            <h2 className={h2}>Selected work</h2>
            <p className="mt-3 text-muted">Open a project to see what went into it.</p>
          </div>
          <div className={cn(wrap, 'mt-10')}>
            <div className="track grid gap-5 md:grid-cols-2">
              {all.map((p, i) => (
                <motion.button key={p.id} onClick={() => setOpen(i)} className="slide group min-w-0 text-left"
                  whileHover={{ y: -8 }} whileTap={{ scale: 0.98 }}>
                  <Card className="flex h-full flex-col p-6 transition-colors group-hover:border-accent">
                    <p className="font-mono text-xs text-muted">{p.kind}</p>
                    <div className="my-5"><Visual p={p} i={i} /></div>
                    <h3 className="font-display text-2xl font-bold md:text-3xl">{p.title}</h3>
                    <p className="mt-3 text-muted">{p.line}</p>
                    <span className="mt-auto pt-6 text-sm font-semibold text-accent">Open project <span className="inline-block transition-transform group-hover:translate-x-2">→</span></span>
                  </Card>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <Games />

        <section id="skills" className={cn(wrap, 'py-20')}>
          <h2 className={h2} data-aos="fade-up">What I work with</h2>
          <div className="mt-8 flex flex-wrap gap-2" data-aos="fade-up">
            {Object.keys(skills).map((t) => (
              <Button key={t} size="sm" variant={t === tab ? 'default' : 'outline'} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</Button>
            ))}
          </div>
          <motion.ul layout className="mt-8 flex flex-wrap gap-3">
            <AnimatePresence mode="popLayout">
              {list.map((s) => (
                <motion.li layout key={s} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }}
                  className="rounded-xl border border-line bg-card px-4 py-3 font-medium">{s}</motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </section>

        <section className={cn(wrap, 'py-20')}>
          <h2 className={h2} data-aos="fade-up">So far</h2>
          <div className="journey relative mt-10 pl-10">
            <svg className="absolute left-0 top-0 h-full w-4" viewBox="0 0 16 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M8 0 V100" stroke="var(--line)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
              <path className="journey-line" d="M8 0 V100" pathLength="1" strokeDasharray="1" stroke="var(--pop)" strokeWidth="4" fill="none" />
            </svg>
            {journey.map((j) => (
              <div key={j.title} className="pb-10" data-aos="fade-left">
                <h3 className="font-display text-2xl font-bold">{j.title}</h3>
                <p className="mt-2 max-w-xl text-muted">{j.text}</p>
              </div>
            ))}
          </div>
        </section>

        <footer id="contact" className="border-t border-line">
          <div className={cn(wrap, 'py-20')}>
            <Orbit className="h-20 w-20" />
            <h2 className={cn(h2, 'mt-4')} data-aos="fade-up">Have something to build?</h2>
            <p className="mt-6 select-all break-all font-mono text-lg md:text-2xl">{profile.email}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic><Button onClick={copy} aria-live="polite">{copied}</Button></Magnetic>
              <Button variant="ghost" onClick={() => go('top')}>Back to top ↑</Button>
            </div>
            <ContactForm />
            <p className="mt-14 text-sm text-muted">{profile.name} · {profile.school}</p>
          </div>
        </footer>

        <AnimatePresence>{open !== null && <Project p={all[open]} i={open} close={() => setOpen(null)} />}</AnimatePresence>
      </div>
    </MotionConfig>
  )
}
