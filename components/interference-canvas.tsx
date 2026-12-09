'use client'

import { useEffect, useRef } from 'react'

const TEAL = [8, 145, 178] as const
const INDIGO = [124, 58, 237] as const
const LAYERS = [16, 26, 16, 26, 16, 34]

function mix(t: number, alpha: number) {
  const r = Math.round(TEAL[0] + (INDIGO[0] - TEAL[0]) * t)
  const g = Math.round(TEAL[1] + (INDIGO[1] - TEAL[1]) * t)
  const b = Math.round(TEAL[2] + (INDIGO[2] - TEAL[2]) * t)
  return `rgba(${r},${g},${b},${alpha})`
}

function drawWave(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  amplitude: number,
  wavelength: number,
  phase: number,
) {
  const dx = x1 - x0
  const dy = y1 - y0
  const length = Math.hypot(dx, dy)
  const ux = dx / length
  const uy = dy / length
  ctx.beginPath()
  for (let s = 0; s <= length; s += 4) {
    const offset = amplitude * Math.sin((2 * Math.PI * s) / wavelength - phase)
    const px = x0 + ux * s - uy * offset
    const py = y0 + uy * s + ux * offset
    if (s === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.stroke()
}

export function InterferenceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }
    let width = 0
    let height = 0
    let frame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
      pointer.ty = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1)
    }

    const draw = (time: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05
      const t = time / 1000

      ctx.clearRect(0, 0, width, height)

      const surface = height * 0.74
      let y = surface
      LAYERS.forEach((thickness, i) => {
        ctx.fillStyle = i % 2 === 0 ? mix(0, 0.07) : mix(1, 0.06)
        ctx.fillRect(0, y, width, thickness)
        ctx.fillStyle = mix(i / LAYERS.length, 0.18)
        ctx.fillRect(0, y, width, 1)
        y += thickness
      })
      ctx.fillStyle = 'rgba(15,23,42,0.04)'
      ctx.fillRect(0, y, width, height - y)

      const rays = Math.max(4, Math.round(width / 260))
      const angle = 0.55 + (pointer.y - 0.5) * 0.25
      const rise = surface * 0.85
      const run = rise * Math.tan(angle)
      const filmThickness = LAYERS[0]

      ctx.lineWidth = 1.25
      for (let i = 0; i < rays; i++) {
        const hitX = ((i + 0.5) / rays) * (width + run) - run * 0.25
        const startX = hitX - run
        const endX = hitX + run
        const topY = surface - rise
        const phase = t * 2.4 + i * 0.9

        ctx.strokeStyle = mix(0.15, 0.32)
        drawWave(ctx, startX, topY, hitX, surface, 5, 26, phase)

        const opticalPath = (4 * Math.PI * 1.46 * filmThickness) / 26
        const delta = opticalPath + pointer.x * Math.PI * 2 + i * 0.35 + t * 0.4
        const interference = 0.5 + 0.5 * Math.cos(delta)

        ctx.strokeStyle = mix(interference, 0.18 + 0.32 * interference)
        drawWave(ctx, hitX, surface, endX, topY, 5, 26, phase)

        const shift = filmThickness * Math.tan(angle) * 2
        ctx.strokeStyle = mix(1 - interference, 0.12 + 0.2 * (1 - interference))
        drawWave(ctx, hitX + shift, surface, endX + shift, topY, 4, 26, phase + delta)

        ctx.strokeStyle = mix(0.5, 0.16)
        drawWave(ctx, hitX, surface, hitX + shift / 2, surface + filmThickness, 3, 18, phase)
      }

      const fade = ctx.createLinearGradient(0, 0, 0, height * 0.5)
      const bg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim() || '#ffffff'
      const [br, bgc, bb] = [1, 3, 5].map((o) => parseInt(bg.slice(o, o + 2), 16) || 255)
      fade.addColorStop(0, `rgba(${br},${bgc},${bb},0.9)`)
      fade.addColorStop(1, `rgba(${br},${bgc},${bb},0)`)
      ctx.fillStyle = fade
      ctx.fillRect(0, 0, width, height * 0.5)

      if (!reduceMotion) frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointer)
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
