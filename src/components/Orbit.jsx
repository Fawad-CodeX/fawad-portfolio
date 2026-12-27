// Lottie: a tiny vector animation defined inline, so there is no file to download.
import { useEffect, useRef } from 'react'
import lottie from 'lottie-web/build/player/lottie_light'

const still = (v) => ({ a: 0, k: v })
const turn = (from, to) => ({ a: 1, k: [
  { t: 0, s: [from], i: { x: [0.6], y: [1] }, o: { x: [0.4], y: [0] } }, { t: 90, s: [to] },
] })
const dot = (ind, x, size, color, rot) => ({
  ty: 4, ind, ip: 0, op: 90, st: 0,
  ks: { o: still(100), r: rot, p: still([50, 50, 0]), a: still([0, 0, 0]), s: still([100, 100, 100]) },
  shapes: [{ ty: 'gr', it: [
    { ty: 'el', p: still([x, 0]), s: still([size, size]) },
    { ty: 'fl', c: still(color), o: still(100) },
    { ty: 'tr', p: still([0, 0]), a: still([0, 0]), s: still([100, 100]), r: still(0), o: still(100) },
  ] }],
})
const data = { v: '5.7.0', fr: 60, ip: 0, op: 90, w: 100, h: 100, layers: [
  dot(1, 36, 16, [1, 0.42, 0.29, 1], turn(0, 360)),
  dot(2, 22, 11, [0.3, 0.4, 1, 1], turn(180, -180)),
  dot(3, 0, 18, [0.45, 0.5, 0.75, 1], still(0)),
] }

export default function Orbit({ className }) {
  const ref = useRef(null)
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const a = lottie.loadAnimation({ container: ref.current, renderer: 'svg', loop: !reduce, autoplay: !reduce, animationData: structuredClone(data) })
    if (reduce) a.goToAndStop(15, true)
    return () => a.destroy()
  }, [])
  return <div ref={ref} aria-hidden="true" className={className} />
}
