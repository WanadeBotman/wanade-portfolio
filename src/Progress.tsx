import { useEffect, useRef, type CSSProperties } from 'react'
import { scroller } from './motion'

const MARKS = [
  ['Work', 'work'],
  ['About', 'about'],
  ['Contact', 'contact'],
] as const

/**
 * Stands in for the scrollbar: a rail that fills as the page scrolls, shows how far along you are,
 * marks where each section starts, and can be dragged or clicked like a scrollbar.
 * Decorative for assistive tech, since the page still scrolls the usual ways.
 */
export function Progress() {
  const rail = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const num = el.querySelector<HTMLElement>('.rail-num')!
    const fill = el.querySelector<HTMLElement>('.rail-fill')!
    const thumb = el.querySelector<HTMLElement>('.rail-thumb')!
    const ticks = [...el.querySelectorAll<HTMLElement>('.rail-mark')]
    const main = document.querySelector('main')
    const max = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight)

    // Where each section starts, as a share of the page
    let fracs: number[] = []
    const measure = () => {
      fracs = MARKS.map(([, id]) => {
        if (id === 'contact' && main) return Math.min(1, (main.offsetTop + main.offsetHeight - window.innerHeight) / max())
        const s = document.getElementById(id)
        return s ? Math.min(1, (s.getBoundingClientRect().top + window.scrollY) / max()) : 0
      })
      ticks.forEach((t, i) => (t.style.top = `${(fracs[i] * 100).toFixed(2)}%`))
    }
    measure()
    const settle = window.setTimeout(measure, 1500)

    let shown = -1
    let lastY = -1
    let lastH = -1
    let liveUntil = 0
    let dragging = false
    let raf = 0
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick)
      const y = window.scrollY
      const H = el.clientHeight
      if (y !== lastY || H !== lastH) {
        if (lastY !== -1 && y !== lastY) liveUntil = t + 1000
        lastY = y
        lastH = H
        const p = Math.min(1, Math.max(0, y / max()))
        // The thumb is as long as the share of the page that fits on screen
        const h = Math.max(28, (H * window.innerHeight) / document.documentElement.scrollHeight)
        const top = p * (H - h)
        thumb.style.height = `${h.toFixed(1)}px`
        thumb.style.transform = `translate3d(0, ${top.toFixed(1)}px, 0)`
        fill.style.transform = `scaleY(${((top + h / 2) / H).toFixed(4)})`
        num.style.transform = `translate3d(0, ${(top + h / 2).toFixed(1)}px, 0)`
        const n = Math.round(p * 100)
        if (n !== shown) {
          shown = n
          num.textContent = `${n}%`
        }
        let cur = -1
        ticks.forEach((k, i) => {
          const passed = p >= fracs[i] - 0.002
          k.toggleAttribute('data-passed', passed)
          if (passed) cur = i
        })
        ticks.forEach((k, i) => k.toggleAttribute('data-current', i === cur))
      }
      el.toggleAttribute('data-live', dragging || t < liveUntil)
      el.toggleAttribute('data-drag', dragging)
    }
    raf = requestAnimationFrame(tick)

    const to = (clientY: number, smooth: boolean) => {
      // The thumb's middle follows the pointer
      const r = el.getBoundingClientRect()
      const h = thumb.offsetHeight
      const target = Math.min(1, Math.max(0, (clientY - r.top - h / 2) / Math.max(1, r.height - h))) * max()
      if (scroller.lenis) scroller.lenis.scrollTo(target, smooth ? { duration: 0.8 } : { immediate: true })
      else window.scrollTo(0, target)
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || (e.target as HTMLElement).closest('.rail-mark')) return
      e.preventDefault()
      dragging = true
      el.setPointerCapture(e.pointerId)
      to(e.clientY, true)
    }
    const onMove = (e: PointerEvent) => {
      if (dragging) to(e.clientY, false)
    }
    const onUp = () => {
      dragging = false
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    window.addEventListener('resize', measure)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(settle)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <div ref={rail} aria-hidden="true" className="rail">
      <span className="rail-track" />
      <span className="rail-fill" />
      <span className="rail-thumb" />
      {MARKS.map(([label, id], i) => (
        <a key={id} href={`#${id}`} data-to={id} tabIndex={-1} className="rail-mark" style={{ '--k': i } as CSSProperties}>
          <span className="rail-label">
            <i>0{i + 1}</i>
            {label}
          </span>
        </a>
      ))}
      <span className="rail-num">0%</span>
    </div>
  )
}
