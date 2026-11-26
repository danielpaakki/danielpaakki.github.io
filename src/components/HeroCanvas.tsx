'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const SEGMENTS = 100
const CYCLE = 7

function sampleBezier(
  x0: number, y0: number,
  x1: number, y1: number,
  x2: number, y2: number,
  x3: number, y3: number,
): Float32Array {
  const pos = new Float32Array((SEGMENTS + 1) * 3)
  for (let i = 0; i <= SEGMENTS; i++) {
    const t = i / SEGMENTS
    const mt = 1 - t
    pos[i * 3]     = mt**3*x0 + 3*mt**2*t*x1 + 3*mt*t**2*x2 + t**3*x3
    pos[i * 3 + 1] = mt**3*y0 + 3*mt**2*t*y1 + 3*mt*t**2*y2 + t**3*y3
    pos[i * 3 + 2] = 0
  }
  return pos
}

function randomCurve(w: number, h: number): Float32Array {
  const x0 = (Math.random() - 0.5) * w * 1.6
  const y0 = (Math.random() - 0.5) * h * 1.6
  const x3 = (Math.random() - 0.5) * w * 1.6
  const y3 = (Math.random() - 0.5) * h * 1.6
  const spread = Math.max(w, h) * 0.5
  const x1 = x0 + (Math.random() - 0.5) * spread
  const y1 = y0 + (Math.random() - 0.5) * spread
  const x2 = x3 + (Math.random() - 0.5) * spread
  const y2 = y3 + (Math.random() - 0.5) * spread
  return sampleBezier(x0, y0, x1, y1, x2, y2, x3, y3)
}

type Stroke = {
  line: THREE.Line
  mat: THREE.LineBasicMaterial
  geo: THREE.BufferGeometry
  timeOffset: number
  baseOpacity: number
  isGold: boolean
}

export default function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const w = mount.clientWidth
    const h = mount.clientHeight
    const strokeCount = w < 768 ? 7 : 14

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#0F1E52')

    const camera = new THREE.OrthographicCamera(-w/2, w/2, h/2, -h/2, 0.1, 100)
    camera.position.z = 10

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    const strokes: Stroke[] = []
    for (let i = 0; i < strokeCount; i++) {
      const positions = randomCurve(w, h)
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geo.setDrawRange(0, 0)

      const isGold = i % 5 === 0
      const mat = new THREE.LineBasicMaterial({
        color: isGold ? 0xC07825 : 0xffffff,
        transparent: true,
        opacity: 0,
      })

      const line = new THREE.Line(geo, mat)
      scene.add(line)

      strokes.push({
        line,
        mat,
        geo,
        timeOffset: (i / strokeCount) * CYCLE,
        baseOpacity: isGold
          ? 0.18 + Math.random() * 0.22
          : 0.06 + Math.random() * 0.12,
        isGold,
      })
    }

    const clock = new THREE.Clock()
    let rafId: number

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      for (const stroke of strokes) {
        const t = ((elapsed + stroke.timeOffset) % CYCLE) / CYCLE

        let drawProgress: number
        let opacity: number

        if (t < 0.45) {
          drawProgress = t / 0.45
          opacity = stroke.baseOpacity * Math.min(1, drawProgress * 4)
        } else if (t < 0.65) {
          drawProgress = 1
          opacity = stroke.baseOpacity
        } else {
          drawProgress = 1
          opacity = stroke.baseOpacity * (1 - (t - 0.65) / 0.35)
        }

        if (t < 0.015 && elapsed > 2) {
          const newPos = randomCurve(w, h)
          const attr = stroke.geo.attributes.position as THREE.BufferAttribute
          attr.copyArray(newPos)
          attr.needsUpdate = true
          stroke.baseOpacity = stroke.isGold
            ? 0.18 + Math.random() * 0.22
            : 0.06 + Math.random() * 0.12
        }

        stroke.geo.setDrawRange(0, Math.floor(drawProgress * (SEGMENTS + 1)))
        stroke.mat.opacity = Math.max(0, opacity)
      }

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      const nw = mount.clientWidth
      const nh = mount.clientHeight
      camera.left   = -nw / 2
      camera.right  =  nw / 2
      camera.top    =  nh / 2
      camera.bottom = -nh / 2
      camera.updateProjectionMatrix()
      renderer.setSize(nw, nh)
    }

    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0" style={{ pointerEvents: 'none' }} />
}
