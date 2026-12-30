import Lenis from 'lenis'
import { heroStart } from './start'

/** The smooth scroller, for parts of the page that move it, like the progress rail */
export const scroller: { lenis: Lenis | null } = { lenis: null }

/** Smooth scrolling, reveal-on-scroll and the hero's scroll parallax. Returns a cleanup. */
export function startMotion() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lenis = still ? null : new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) })
  scroller.lenis = lenis

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-in')
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  )
  document.querySelectorAll('[data-reveal], [data-reveal-plate]').forEach((el) => io.observe(el))

  const pin = document.querySelector<HTMLElement>('[data-hero="pin"]')
  const zone = pin?.firstElementChild as HTMLElement | null
  const hints = [...document.querySelectorAll<HTMLElement>('[data-hero="hint"]')]
  const caption = document.querySelector<HTMLElement>('[data-hero="caption"]')
  const chars = [...document.querySelectorAll<HTMLElement>('.chars > span')]
  const weights = chars.map(() => 440)
  const mouse = { x: -9999, y: -9999 }
  const portrait = document.querySelector<HTMLElement>('[data-hero="portrait"]')
  const name = document.querySelector<HTMLElement>('[data-hero="name"]')
  const vels = [...document.querySelectorAll<HTMLElement>('[data-vel]')]
  // The surname takes the portrait's lens: inside it, the letters are written in code
  const lastChars = [...document.querySelectorAll<HTMLElement>('.name-last .chars > span')]
  const nameEl = document.querySelector<HTMLElement>('[data-name]')
  const nameRing = document.querySelector<HTMLElement>('[data-name-lens]')
  const lens = { x: 0, y: 0, r: 0 }
  let tileW = 400
  let codeUrl = ''
  // The lens starts drifting along the surname on its own once the letters have risen
  let lensFrom = 0
  heroStart.then(() => {
    lensFrom = performance.now() + 2400
  })
  const placeChars = () => lastChars.forEach((c) => {
    c.style.setProperty('--ox', `${c.offsetLeft}px`)
    c.style.setProperty('--oy', `${c.offsetTop}px`)
  })
  if (lastChars.length && nameEl) {
    placeChars()
    window.addEventListener('resize', placeChars)
    document.fonts.load('500 10px "Geist Mono Variable"', "const dev = {}; function () => 'Wanade';").catch(() => {}).then(() => {
      const code = `const dev = { name: 'Wanade Botman', role: 'Full-Stack Developer', open: true }; function build(idea) { return ship(test(design(idea))) } export default async function handler(req) { const slots = await free(req.day); return json(slots) } type Stack = 'React' | 'TypeScript' | 'Node.js' | 'PostgreSQL';`
      const fs = 9
      const dpr = 2
      const cv = document.createElement('canvas')
      const cx = cv.getContext('2d')!
      cx.font = `500 ${fs}px "Geist Mono Variable", ui-monospace, monospace`
      const cw = cx.measureText('0').width
      const lh = Math.round(fs * 1.15)
      const cols = 96
      const rows = 28
      cv.width = Math.round(cols * cw * dpr)
      cv.height = rows * lh * dpr
      cx.scale(dpr, dpr)
      cx.font = `500 ${fs}px "Geist Mono Variable", ui-monospace, monospace`
      cx.textBaseline = 'top'
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const g = code[(r * 53 + c) % code.length]
          const seed = Math.sin(r * 91.7 + c * 13.3) * 43758.5
          const n = seed - Math.floor(seed)
          cx.fillStyle = n > 0.86 ? '#ffffff' : '#edebe6'
          cx.globalAlpha = g === ' ' ? 0.3 : 0.55 + n * 0.45
          cx.fillText(g === ' ' ? '·' : g, c * cw, r * lh)
        }
      }
      // A short blob link, not a data URL: a long string in a custom property is re-read on every restyle
      cv.toBlob((blob) => {
        if (!blob) return
        codeUrl = URL.createObjectURL(blob)
        nameEl.style.setProperty('--code', `url(${codeUrl})`)
        nameEl.style.setProperty('--tile', `${(cols * cw).toFixed(2)}px ${rows * lh}px`)
        tileW = cols * cw
      })
    })
  }
  const lits = [...document.querySelectorAll<HTMLElement>('[data-lit]')].map((el) => ({ el, words: [...el.querySelectorAll<HTMLElement>('.lit-word')] }))

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    mouse.x = e.clientX
    mouse.y = e.clientY
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  // Touch screens have no cursor: a finger on the name stands in for it, and one sweep runs after the intro
  const touch = window.matchMedia('(hover: none)').matches
  let sweep = 0
  let sweepTimer = 0
  const onTouch = (e: TouchEvent) => {
    const t = e.touches[0]
    if (!t) return
    sweep = 0
    mouse.x = t.clientX
    mouse.y = t.clientY
  }
  const offTouch = () => {
    mouse.x = mouse.y = -9999
  }
  if (touch && !still) {
    window.addEventListener('touchstart', onTouch, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('touchend', offTouch, { passive: true })
    heroStart.then(() => {
      sweepTimer = window.setTimeout(() => (sweep = performance.now()), 1900)
    })
  }
  const copy = document.querySelector<HTMLElement>('[data-hero="copy"]')
  const header = document.querySelector<HTMLElement>('[data-header]')
  let lastY = window.scrollY

  // The nav: a soft mark slides under the section on screen, and follows the pointer across the links
  const navEl = document.querySelector<HTMLElement>('[data-nav]')
  const mark = navEl?.querySelector<HTMLElement>('.nav-mark')
  const navLinks = [...document.querySelectorAll<HTMLElement>('[data-nav-link]')]
  const mainEl = document.querySelector('main')
  let active = ''
  let hovered: HTMLElement | null = null
  const place = () => {
    if (!mark || !navEl) return
    const el = hovered ?? navLinks.find((l) => l.dataset.navLink === active && l.classList.contains('nav-link')) ?? null
    if (!el) {
      mark.style.opacity = '0'
      return
    }
    mark.style.opacity = '1'
    mark.style.width = `${el.offsetWidth}px`
    mark.style.transform = `translateX(${el.offsetLeft}px)`
  }
  const spy = () => {
    const vh = window.innerHeight
    let id = ''
    for (const s of ['work', 'about']) {
      const el = document.getElementById(s)
      if (el && el.getBoundingClientRect().top < vh * 0.45) id = s
    }
    if (mainEl && mainEl.getBoundingClientRect().bottom < vh * 0.6) id = 'contact'
    if (id === active) return
    active = id
    for (const l of navLinks) l.toggleAttribute('data-active', l.dataset.navLink === id)
    place()
  }
  const onNavOver = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const l = (e.target as HTMLElement).closest<HTMLElement>('.nav-link')
    if (l === hovered) return
    hovered = l
    place()
  }
  const onNavOut = () => {
    hovered = null
    place()
  }
  // On a phone the mark jumps to the tapped link straight away, before the scroll gets there
  let tapTimer = 0
  const onNavTap = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return
    const l = (e.target as HTMLElement).closest<HTMLElement>('.nav-link')
    if (!l) return
    hovered = l
    place()
    window.clearTimeout(tapTimer)
    tapTimer = window.setTimeout(() => {
      hovered = null
      place()
    }, 1400)
  }
  navEl?.addEventListener('pointerdown', onNavTap)
  navEl?.addEventListener('pointerover', onNavOver)
  navEl?.addEventListener('pointerleave', onNavOut)
  window.addEventListener('resize', place)
  if (still) for (const { words } of lits) words.forEach((w) => w.style.setProperty('--lit', '1'))
  // Which of the name's letters belong to the surname, and the lens state each one was last given
  const lastIdx = lastChars.map((c) => chars.indexOf(c))
  const lensOn = lastChars.map(() => false)
  let ringR = 0
  const litShown = lits.map(({ words }) => words.map(() => -1))
  let prevY = -1
  let prevVh = -1

  const onScroll = () => {
    const y = window.scrollY
    const vh = window.innerHeight
    const span = pin ? Math.max(1, pin.offsetHeight - vh) : vh
    // pinned: 0 to 1 while the hero is held; exit: 0 to 1 over the next screen as it scrolls away
    const pinned = Math.min(1, Math.max(0, y / span))
    const exit = Math.min(1, Math.max(0, (y - span) / vh))
    const moved = y !== prevY || vh !== prevVh
    prevY = y
    prevVh = vh

    // Everything tied to the scroll position runs only when the page has moved: reads first, then writes
    if (moved) {
      const litRects = still ? [] : lits.map(({ el }) => el.getBoundingClientRect())
      const velRects = still ? [] : vels.map((el) => el.parentElement!.getBoundingClientRect())

      header?.toggleAttribute('data-scrolled', y > 24)
      spy()
      if (header && Math.abs(y - lastY) > 4) {
        const hide = y > lastY && y > vh * 0.6
        header.style.transform = hide ? 'translateY(-100%)' : ''
        header.toggleAttribute('data-hidden', hide)
        lastY = y
      }
      zone?.style.setProperty('--reveal', pinned.toFixed(4))
      for (const h of hints) h.style.opacity = String(Math.max(0, 1 - pinned * 6))
      if (caption) caption.style.opacity = String(Math.min(1, Math.max(0, (pinned - 0.6) / 0.25)) * (1 - exit * 3))
      if (copy) copy.style.opacity = String(Math.max(0, 1 - pinned * 2.5))
      if (!still) {
        if (portrait) portrait.style.transform = `translate3d(0, ${(exit * 22).toFixed(2)}%, 0) scale(${(1 - exit * 0.06).toFixed(4)})`
        if (name) name.style.transform = `translate3d(0, ${(exit * 22).toFixed(2)}%, 0)`
        zone?.style.setProperty('--dim', (exit * 0.9).toFixed(4))
        lits.forEach(({ words }, b) => {
          const r = litRects[b]
          if (r.bottom < 0 || r.top > vh) return
          // Lights up from when the block enters the lower part of the screen until its end reaches the middle
          const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)))
          const lit = p * (words.length + 4)
          words.forEach((w, i) => {
            const v = Math.round(Math.min(1, Math.max(0, lit - i)) * 100) / 100
            if (v === litShown[b][i]) return
            litShown[b][i] = v
            w.style.setProperty('--lit', String(v))
          })
        })
        vels.forEach((el, k) => {
          const r = velRects[k]
          if (r.bottom < -200 || r.top > vh + 200) return
          const off = r.top + r.height / 2 - vh / 2
          el.style.transform = `translate3d(0, ${(off * Number(el.dataset.vel)).toFixed(1)}px, 0)`
        })
      }
    }
    if (still) return

    // The name: letters thicken and brighten near the cursor, and the surname carries the code lens
    const near = y < span + vh * 0.2
    if (!near) return
    const now = performance.now()
    if (sweep && chars.length) {
      const t = (now - sweep) / 1600
      if (t > 1) {
        sweep = 0
        offTouch()
      }
    }
    const pointing = mouse.x > -9000 || sweep > 0
    const resting = !pointing && weights.every((w) => Math.abs(w - 440) < 0.3)
    const lensLive = lastChars.length > 0 && !!nameEl && ((lensFrom > 0 && now > lensFrom) || lens.r > 0 || pinned > 0.005 || pointing)
    if (resting && !lensLive) return

    // All reads for this frame, before any write
    const rects = chars.map((c) => c.getBoundingClientRect())
    const ringBox = nameRing && lensLive ? nameEl!.getBoundingClientRect() : null

    if (sweep && chars.length) {
      // From before the first letter to past the last one, across however many lines the name sets on
      const t = (now - sweep) / 1600
      const a = rects[0]
      const b = rects[rects.length - 1]
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      mouse.x = a.left - 120 + (Math.max(b.right, a.right) - a.left + 240) * e
      mouse.y = a.top + a.height / 2 + (b.top - a.top) * e
    }
    if (!resting) {
      const reach = Math.max(110, Math.min(260, window.innerWidth * 0.22))
      chars.forEach((c, i) => {
        let target = 440
        if (mouse.x > -9000) {
          const r = rects[i]
          const d = Math.hypot(r.left + r.width / 2 - mouse.x, r.top + r.height / 2 - mouse.y)
          const k = Math.max(0, 1 - d / reach)
          target = 440 + 230 * k * k
        }
        const w = weights[i] + (target - weights[i]) * 0.14
        if (Math.abs(w - weights[i]) > 0.3 || Math.abs(target - w) > 0.3) {
          weights[i] = w
          c.style.fontVariationSettings = `'opsz' 72, 'wght' ${w.toFixed(1)}`
          c.style.setProperty('--heat', ((w - 440) / 230).toFixed(3))
        } else if (weights[i] !== target) {
          weights[i] = target
          c.style.fontVariationSettings = `'opsz' 72, 'wght' ${target}`
          c.style.setProperty('--heat', ((target - 440) / 230).toFixed(3))
        }
      })
    }
    if (!lensLive || !nameEl) return

    const a = rects[lastIdx[0]]
    const b = rects[lastIdx[lastIdx.length - 1]]
    const R = a.height * 0.42
    const inside = mouse.x > a.left - R * 0.5 && mouse.x < b.right + R * 0.5 && mouse.y > a.top - R * 0.4 && mouse.y < a.bottom + R * 0.4
    let tx = lens.x
    let ty = lens.y
    let tr = 0
    if (lensFrom && now > lensFrom) {
      // A slow figure-of-eight across the word, opening gently the first time
      const s = (now - lensFrom) / 1000
      const open = Math.min(1, s / 1.2)
      tx = a.left + (b.right - a.left) * (0.5 - 0.42 * Math.cos(s * 0.5))
      ty = (a.top + a.bottom) / 2 + a.height * 0.14 * Math.sin(s * 1.1)
      tr = R * (1 - Math.pow(1 - open, 3))
    }
    if (inside) {
      tx = mouse.x
      ty = mouse.y
      tr = R
    }
    // While the hero is held, scrolling opens the lens over the whole surname, in step with the portrait
    if (pinned > 0.005) {
      const e = pinned < 0.5 ? 4 * pinned ** 3 : 1 - Math.pow(-2 * pinned + 2, 3) / 2
      if (!inside) {
        tx = (a.left + b.right) / 2
        ty = (a.top + a.bottom) / 2
      }
      tr = Math.max(tr, (b.right - a.left) * 0.62 * e)
    }
    if (lens.r < 0.5 && tr > 0) {
      lens.x = tx
      lens.y = ty
    }
    lens.x += (tx - lens.x) * 0.22
    lens.y += (ty - lens.y) * 0.22
    lens.r += (tr - lens.r) * 0.16
    if (lens.r < 0.5) lens.r = 0

    // Only the letters the lens touches are updated, so only they repaint. The code inside steps on
    // about ten times a second, like text being typed, rather than every frame
    const flow = lens.r > 0 ? `${(-((Math.floor(now / 100) * 100) / 16000) % 1 * tileW).toFixed(1)}px` : '0px'
    lastChars.forEach((c, k) => {
      const r = rects[lastIdx[k]]
      const pad = r.height * 0.3
      const dx = Math.max(r.left - pad - lens.x, 0, lens.x - r.right - pad)
      const dy = Math.max(r.top - pad - lens.y, 0, lens.y - r.bottom - pad)
      const hit = lens.r > 0 && dx * dx + dy * dy < lens.r * lens.r
      if (hit) {
        c.style.setProperty('--lr', `${lens.r.toFixed(1)}px`)
        c.style.setProperty('--lx', `${(lens.x - r.left).toFixed(1)}px`)
        c.style.setProperty('--ly', `${(lens.y - r.top).toFixed(1)}px`)
        c.style.setProperty('--flow', flow)
        lensOn[k] = true
      } else if (lensOn[k]) {
        c.style.setProperty('--lr', '0px')
        lensOn[k] = false
      }
    })
    if (nameRing && ringBox) {
      // A ring of fixed size, scaled, so moving it never touches layout
      if (Math.abs(ringR - R) > 1) {
        ringR = R
        nameRing.style.setProperty('--lr', `${R.toFixed(1)}px`)
      }
      nameRing.style.transform = `translate3d(${(lens.x - ringBox.left).toFixed(1)}px, ${(lens.y - ringBox.top).toFixed(1)}px, 0) scale(${ringR ? (lens.r / ringR).toFixed(3) : 0})`
      nameRing.style.opacity = lens.r > 4 && pinned < 0.05 ? '1' : '0'
    }
  }

  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-to]')
    if (!a) return
    e.preventDefault()
    const id = a.dataset.to!
    const target = id === 'top' ? 0 : document.getElementById(id)
    if (target === null) return
    if (lenis) lenis.scrollTo(target, { offset: 0 })
    else if (target === 0) window.scrollTo(0, 0)
    else target.scrollIntoView()
  }
  document.addEventListener('click', onClick)

  let raf = 0
  const loop = (t: number) => {
    lenis?.raf(t)
    onScroll()
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)

  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    io.disconnect()
    document.removeEventListener('click', onClick)
    window.removeEventListener('pointermove', onPointer)
    navEl?.removeEventListener('pointerover', onNavOver)
    navEl?.removeEventListener('pointerdown', onNavTap)
    window.clearTimeout(tapTimer)
    navEl?.removeEventListener('pointerleave', onNavOut)
    window.removeEventListener('resize', place)
    window.removeEventListener('resize', placeChars)
    if (codeUrl) URL.revokeObjectURL(codeUrl)
    window.removeEventListener('touchstart', onTouch)
    window.removeEventListener('touchmove', onTouch)
    window.removeEventListener('touchend', offTouch)
    window.clearTimeout(sweepTimer)
  }
}
