/**
 * Phones and tablets have no hover. This marks the page as touch so hover states stop sticking after a tap,
 * gives a tapped element its hover state for a beat, and drifts the About portrait with the scroll.
 * Returns a cleanup.
 */
const TAPPABLE = '.nav-brand, .nav-cta, .tool, .ct-link, .ct-mail, .ct-copy, .ft-top, .ft-name, .early-card, .plate'

export function startTouch() {
  if (!window.matchMedia('(hover: none)').matches) return () => {}
  const root = document.documentElement
  root.classList.add('touch')
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const timers = new Map<Element, number>()
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return
    const el = (e.target as HTMLElement).closest<HTMLElement>(TAPPABLE)
    if (!el) return
    // The colour floods from under the finger
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
    el.classList.remove('is-tap')
    void el.offsetWidth
    el.classList.add('is-tap')
    window.clearTimeout(timers.get(el))
    timers.set(el, window.setTimeout(() => el.classList.remove('is-tap'), 1100))
  }
  document.addEventListener('pointerdown', onDown, { passive: true })

  const photo = document.querySelector<HTMLElement>('[data-photo]')
  let raf = 0
  const tick = () => {
    raf = requestAnimationFrame(tick)
    if (!photo) return
    const r = photo.getBoundingClientRect()
    const vh = window.innerHeight
    if (r.bottom < 0 || r.top > vh) return
    // -1 as it enters at the bottom, 1 as it leaves at the top
    const p = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)))
    photo.style.setProperty('--py', `${(p * 22).toFixed(1)}px`)
  }
  if (!still) raf = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(raf)
    document.removeEventListener('pointerdown', onDown)
    timers.forEach((t) => window.clearTimeout(t))
    root.classList.remove('touch')
  }
}
