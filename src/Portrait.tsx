import { useEffect, useRef } from 'react'
import { heroStart } from './start'

const SRC = '/img/portrait.webp'

/** The text the portrait is drawn in when the lens passes over it. */
const CODE = `const dev = { name: 'Wanade Botman', role: 'Full-Stack Developer', open: true };
function build(idea) { const plan = design(idea); const app = ship(test(plan)); return app; }
export default async function handler(req) { const slots = await free(req.day); return json(slots); }
const safeToday = (left - debitOrders) / daysToPayday;
if (!booking.ok) throw new Error('That time was just taken');
type Stack = 'React' | 'TypeScript' | 'Node.js' | 'PostgreSQL' | 'Supabase';
`.replace(/\s+/g, ' ')

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

/**
 * The hero portrait. A lens follows the cursor (or a finger) and shows the
 * same photo redrawn in code, which keeps flowing as if it is being written.
 * When nobody is pointing, the lens closes so the whole photo shows. While the
 * hero is pinned, scrolling (the --reveal value on the zone) opens the lens
 * until the whole figure is code.
 */
export function Portrait({ zone }: { zone: React.RefObject<HTMLElement | null> }) {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const depth = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    const cv = canvas.current
    const area = zone.current
    const layer = depth.current
    if (!el || !cv || !area || !layer) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.src = SRC
    let gone = false

    // Everything the code drawing needs, worked out once per size
    let W = 0
    let H = 0
    let fs = 8
    let cw = 4.8
    let ch = 8.2
    let cells: { x: number; y: number; l: number }[] = []
    let sil: HTMLCanvasElement | null = null
    let ready = false

    const prepare = async () => {
      await img.decode().catch(() => {})
      await document.fonts.load('500 10px "Geist Mono Variable"', CODE.slice(0, 80)).catch(() => {})
      if (gone || !img.naturalWidth) return
      const r = el.getBoundingClientRect()
      W = r.width
      H = r.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // A solid silhouette, so the lens hides the photo cleanly
      sil = document.createElement('canvas')
      sil.width = cv.width
      sil.height = cv.height
      const sc = sil.getContext('2d')!
      sc.drawImage(img, 0, 0, sil.width, sil.height)
      sc.globalCompositeOperation = 'source-in'
      sc.fillStyle = '#0c0c0c'
      sc.fillRect(0, 0, sil.width, sil.height)

      // Sample the photo on a grid of character cells, fine enough that the face still reads
      fs = clamp(Math.round(W / 90), 6, 8)
      cw = fs * 0.6
      ch = fs * 1.02
      const cols = Math.floor(W / cw)
      const rows = Math.floor(H / ch)
      const s = document.createElement('canvas')
      s.width = cols
      s.height = rows
      const sx = s.getContext('2d', { willReadFrequently: true })!
      sx.imageSmoothingQuality = 'high'
      sx.drawImage(img, 0, 0, cols, rows)
      const px = sx.getImageData(0, 0, cols, rows).data

      // Stretch the tones of the subject so the face uses the whole range, then lift the mid-tones
      const lums: number[] = []
      for (let i = 0; i < px.length; i += 4) if (px[i + 3] >= 140) lums.push((0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255)
      lums.sort((p, q) => p - q)
      const lo = lums[Math.floor(lums.length * 0.04)] ?? 0
      const hi = lums[Math.floor(lums.length * 0.985)] ?? 1
      cells = []
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4
          if (px[i + 3] < 140) continue
          const lum = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255
          cells.push({ x: x * cw, y: y * ch, l: Math.pow(clamp((lum - lo) / Math.max(0.01, hi - lo)), 0.72) })
        }
      }
      ready = true
      paint(0, 0, 0, W, H)
    }

    /** Redraws one rectangle of the code portrait, with the text moved along by `shift` characters. */
    const paint = (shift: number, x0: number, y0: number, x1: number, y1: number) => {
      if (!ready || !sil) return
      x0 = Math.max(0, Math.floor(x0))
      y0 = Math.max(0, Math.floor(y0))
      x1 = Math.min(W, Math.ceil(x1))
      y1 = Math.min(H, Math.ceil(y1))
      if (x1 <= x0 || y1 <= y0) return
      const k = sil.width / W
      ctx.save()
      ctx.beginPath()
      ctx.rect(x0, y0, x1 - x0, y1 - y0)
      ctx.clip()
      ctx.clearRect(x0, y0, x1 - x0, y1 - y0)
      ctx.globalAlpha = 1
      ctx.drawImage(sil, x0 * k, y0 * k, (x1 - x0) * k, (y1 - y0) * k, x0, y0, x1 - x0, y1 - y0)
      ctx.textBaseline = 'top'
      ctx.fillStyle = '#f2f2ee'
      // Two passes, one per weight, so the font only changes twice
      for (const heavy of [false, true]) {
        ctx.font = `${heavy ? 600 : 450} ${fs}px "Geist Mono Variable", ui-monospace, monospace`
        for (let i = 0; i < cells.length; i++) {
          const c = cells[i]
          if (c.y + ch < y0 || c.y > y1 || c.x + cw < x0 || c.x > x1) continue
          if (c.l > 0.7 !== heavy) continue
          const g = CODE[(i + shift) % CODE.length]
          if (g === ' ' && c.l < 0.45) continue
          ctx.globalAlpha = 0.22 + c.l * 0.78
          ctx.fillText(g === ' ' ? '·' : g, c.x, c.y)
        }
      }
      ctx.restore()
    }
    prepare()

    // Lens position, eased toward its target every frame
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cur = { x: 0, y: 0, r: 0 }
    const tgt = { x: 0, y: 0, r: 0 }
    let pointing = false
    let size = el.getBoundingClientRect()

    const rest = () => {
      tgt.x = size.width * 0.43
      tgt.y = size.height * 0.215
      tgt.r = 0
    }
    rest()
    cur.x = tgt.x
    cur.y = tgt.y

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.buttons === 0 && e.type === 'pointermove') return
      size = el.getBoundingClientRect()
      pointing = true
      tgt.x = e.clientX - size.left
      tgt.y = e.clientY - size.top
      tgt.r = size.width * (e.pointerType === 'mouse' ? 0.22 : 0.24)
    }
    const onLeave = () => {
      pointing = false
      rest()
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') onLeave()
    }
    const onResize = () => {
      size = el.getBoundingClientRect()
      if (!pointing) rest()
      prepare()
    }

    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerdown', onMove)
    area.addEventListener('pointerleave', onLeave)
    area.addEventListener('pointerup', onUp)
    area.addEventListener('pointercancel', onLeave)
    window.addEventListener('resize', onResize)

    const par = { x: 0, y: 0 }
    let raf = 0
    let born = Infinity
    heroStart.then(() => {
      born = performance.now()
    })
    let shift = 0
    let lastFlow = 0
    const tick = (t: number) => {
      size = el.getBoundingClientRect()
      const reveal = parseFloat(area.style.getPropertyValue('--reveal')) || 0
      // The lens opens after the portrait has risen in
      const intro = still ? 1 : clamp((t - born - 700) / 900)
      const ease = 1 - Math.pow(1 - intro, 3)
      // Once, after the entrance, the lens sweeps across the face so people see what it does
      const sweep = still ? 1 : clamp((t - born - 2100) / 1500)
      let f = still ? 1 : 0.14
      if (reveal > 0.005) {
        // Scrolling owns the lens: it grows from the face until the whole figure is code
        const e = reveal < 0.5 ? 4 * reveal ** 3 : 1 - Math.pow(-2 * reveal + 2, 3) / 2
        tgt.x = size.width * 0.5
        tgt.y = size.height * (0.24 + 0.2 * e)
        tgt.r = Math.hypot(size.width, size.height) * 0.62 * e
        f = still ? 1 : 0.3
      } else if (!pointing && sweep > 0 && sweep < 1) {
        const e = sweep < 0.5 ? 2 * sweep * sweep : 1 - Math.pow(-2 * sweep + 2, 2) / 2
        tgt.x = size.width * (0.32 + 0.36 * e)
        tgt.y = size.height * (0.235 - 0.03 * Math.sin(Math.PI * sweep))
        tgt.r = size.width * 0.13 * Math.sin(Math.PI * sweep)
        if (sweep < 0.02) {
          cur.x = tgt.x
          cur.y = tgt.y
        }
      } else if (!pointing && tgt.r !== 0) rest()
      cur.x += (tgt.x - cur.x) * f
      cur.y += (tgt.y - cur.y) * f
      cur.r += (tgt.r * (reveal > 0.005 ? 1 : ease) - cur.r) * (still ? 1 : reveal > 0.005 ? 0.3 : 0.12)
      if (cur.r < 0.5) cur.r = 0
      el.style.setProperty('--x', `${cur.x.toFixed(1)}px`)
      el.style.setProperty('--y', `${cur.y.toFixed(1)}px`)
      el.style.setProperty('--r', `${cur.r.toFixed(1)}px`)
      el.style.setProperty('--ring', cur.r > 4 && reveal < 0.05 ? '1' : '0')

      // Live code: while the lens is open, the text inside it flows on, redrawn only where it shows
      const big = cur.r > size.width * 0.5
      if (!still && cur.r > 2 && t - lastFlow > (big ? 150 : 90)) {
        lastFlow = t
        shift = (shift + 1) % CODE.length
        paint(shift, cur.x - cur.r, cur.y - cur.r, cur.x + cur.r, cur.y + cur.r)
      }

      // Depth: the portrait and the name behind it drift apart a few pixels with the pointer
      const px = pointing && !still ? clamp((tgt.x / size.width) * 2 - 1, -1, 1) : 0
      const py = pointing && !still ? clamp((tgt.y / size.height) * 2 - 1, -1, 1) : 0
      par.x += (px - par.x) * 0.06
      par.y += (py - par.y) * 0.06
      layer.style.transform = `translate3d(${(par.x * -10).toFixed(2)}px, ${(par.y * -6).toFixed(2)}px, 0)`
      area.style.setProperty('--px', par.x.toFixed(3))
      area.style.setProperty('--py', par.y.toFixed(3))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      gone = true
      cancelAnimationFrame(raf)
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerdown', onMove)
      area.removeEventListener('pointerleave', onLeave)
      area.removeEventListener('pointerup', onUp)
      area.removeEventListener('pointercancel', onLeave)
      window.removeEventListener('resize', onResize)
    }
  }, [zone])

  return (
    <div ref={depth} className="h-full will-change-transform">
      <div ref={box} className="relative aspect-[784/1030] h-full select-none">
        <img
          src={SRC}
          fetchPriority="high"
          alt="Wanade Botman in a black suit and tie"
          width={784}
          height={1030}
          draggable={false}
          className="absolute inset-0 size-full object-contain"
        />
        <canvas ref={canvas} aria-hidden="true" className="portrait-code absolute inset-0 size-full" />
        {/* A fine ring marks the edge of the lens */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 size-[calc(var(--r,0px)*2)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 opacity-[var(--ring,0)] mix-blend-difference transition-opacity duration-300"
          style={{ left: 'var(--x)', top: 'var(--y)' }}
        />
      </div>
    </div>
  )
}
