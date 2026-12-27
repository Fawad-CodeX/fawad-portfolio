// Three.js: a rotating network of connected nodes that leans toward the pointer.
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Scene() {
  const host = useRef(null)
  useEffect(() => {
    const el = host.current
    let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.z = 8

    const count = innerWidth < 768 ? 80 : 150
    const pts = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = i * 2.39996
      return new THREE.Vector3(Math.cos(t) * r, y, Math.sin(t) * r).multiplyScalar(2.7)
    })
    const links = []
    pts.forEach((a, i) => pts.slice(i + 1).forEach((b) => { if (a.distanceTo(b) < (count > 100 ? 0.82 : 1.1)) links.push(a, b) }))

    const nodeMat = new THREE.PointsMaterial({ size: 0.085 })
    const lineMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.32 })
    const coreMat = new THREE.MeshBasicMaterial({ wireframe: true })
    const nodes = new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts), nodeMat)
    const net = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(links), lineMat)
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 0), coreMat)
    const group = new THREE.Group()
    group.add(nodes, net, core)
    scene.add(group)

    const paint = () => {
      const css = getComputedStyle(document.documentElement)
      nodeMat.color.set(css.getPropertyValue('--fg').trim())
      lineMat.color.set(css.getPropertyValue('--accent').trim())
      coreMat.color.set(css.getPropertyValue('--pop').trim())
      draw()
    }
    const draw = () => renderer.render(scene, camera)
    const size = () => {
      const { clientWidth: w, clientHeight: h } = el
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.position.z = w < h ? 11 : 8
      camera.updateProjectionMatrix()
      draw()
    }
    const mouse = { x: 0, y: 0 }
    const move = (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5 }

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0, visible = true, spin = 0
    const tick = () => {
      spin += 0.0022
      group.rotation.y += (spin + mouse.x * 0.9 - group.rotation.y) * 0.06
      group.rotation.x += (mouse.y * 0.6 - group.rotation.x) * 0.06
      core.rotation.x -= 0.006
      core.rotation.z += 0.004
      draw()
      frame = visible ? requestAnimationFrame(tick) : 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !frame && !still) tick()
    })
    size(); paint(); io.observe(el)
    const ro = new ResizeObserver(size); ro.observe(el)
    const mq = matchMedia('(prefers-color-scheme: dark)'); mq.addEventListener('change', paint)
    const mo = new MutationObserver(paint); mo.observe(document.documentElement, { attributes: true })
    addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame); io.disconnect(); ro.disconnect(); mo.disconnect()
      mq.removeEventListener('change', paint); removeEventListener('pointermove', move)
      renderer.dispose(); renderer.domElement.remove()
    }
  }, [])
  return <div ref={host} aria-hidden="true" className="absolute inset-0" />
}
