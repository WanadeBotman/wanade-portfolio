import { Fragment, useEffect, useState, type CSSProperties } from 'react'
import { GITHUB, PROJECTS, type Project } from './data'
import { startMotion } from './motion'
import { startTouch } from './touch'
import { startHero } from './start'
import { HeroEditorial } from './hero/Editorial'
import { Systems } from './Systems'
import { Showcase } from './Showcase'
import { Earlier } from './Earlier'
import { About } from './About'
import { Contact } from './Contact'
import { Clock } from './About'
import { Progress } from './Progress'
import { Arrow } from './Arrow'

const NAV = [
  ['Work', 'work'],
  ['About', 'about'],
  ['Contact', 'contact'],
] as const


function Header() {
  return (
    <header data-header className="site-header pointer-events-none fixed inset-x-0 top-0 z-50 text-ink transition-transform duration-500 ease-out-soft">
      <div className="relative mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-2 px-5 min-[380px]:gap-3 sm:h-20 sm:gap-6 sm:px-8">
        <a href="#top" data-to="top" aria-label="Wanade Botman, back to the top" className="nav-brand pointer-events-auto flex items-center gap-3">
          <span className="font-display text-[18px] leading-none font-[400] tracking-[-0.02em] whitespace-nowrap max-[379px]:text-[17px] sm:text-[22px]">
            <span className="sr-only">Wanade Botman</span>
            <span aria-hidden="true" className="nav-name">
              {[...'Wanade Botman'].map((c, i) => (
                <span key={i} className="nav-ch" style={{ '--i': i } as CSSProperties}>
                  <span>{c === ' ' ? '\u00a0' : c}</span>
                </span>
              ))}
            </span>
          </span>
          <span style={{ '--n': 1 } as CSSProperties} className="nav-item nav-time hidden items-center gap-2 font-mono text-[12px] text-ink-3 md:inline-flex">
            <span className="now-dot" />
            Johannesburg <Clock />
          </span>
        </a>
        <nav aria-label="Sections" data-nav className="pointer-events-auto relative flex items-center gap-1 text-[14px]">
          <span aria-hidden="true" className="nav-mark" />
          {NAV.slice(0, 2).map(([label, id], i) => (
            <a key={id} href={`#${id}`} data-to={id} data-nav-link={id} style={{ '--n': i + 2 } as CSSProperties} className="nav-item nav-link relative flex h-9 items-center gap-2 rounded-[8px] px-2 min-[380px]:px-2.5 sm:px-3">
              <span className="hidden font-mono text-[12px] text-ink-3 sm:inline">0{i + 1}</span>
              {label}
            </a>
          ))}
          <a href="#contact" data-to="contact" data-nav-link="contact" style={{ '--n': 4 } as CSSProperties} className="nav-item nav-cta ml-1 flex h-9 items-center gap-2 rounded-[10px] bg-ink px-2.5 min-[380px]:px-3 sm:ml-2 sm:pr-2 sm:pl-3.5 font-medium text-night">
            Contact
            <span className="nav-cta-arrow hidden size-5 sm:grid place-items-center overflow-hidden">
              <Arrow className="!size-3.5" />
            </span>
          </a>
        </nav>
      </div>
    </header>
  )
}

/**
 * The loading screen. A frame flicks through the projects while the counter rolls up with the real
 * loading of the portrait and the fonts, and lands on the portrait at 100. Then the counter rolls out
 * and the screen lifts away in six strips, the same blinds as the About photo.
 * Shown once per visit, and never to people who prefer reduced motion.
 */
const FLICK = ['/img/load/1.webp', '/img/load/2.webp', '/img/load/3.webp', '/img/load/4.webp']
const FACE = '/img/load/5.webp'


function Loader() {
  // Decided once: marking the visit as seen must not cancel the exit that is already running
  const [skip] = useState(() => typeof window !== 'undefined' && (window.matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('wb-seen') === '1'))
  const [n, setN] = useState(0)
  const [frame, setFrame] = useState(0)
  const [done, setDone] = useState(false)
  const [lift, setLift] = useState(false)
  const [gone, setGone] = useState(skip)

  useEffect(() => {
    // The static copy of this screen in index.html showed it before the script arrived; this one takes over
    document.getElementById('boot')?.remove()
    if (skip) {
      startHero()
      return
    }
    let loaded = false
    const img = new Image()
    img.src = '/img/portrait.webp'
    // Waits for the portrait and the two faces the first screen is set in, never for the rest,
    // and never longer than 2.5 seconds: past that the page shows and the fonts swap in when they land
    const fonts = Promise.all([document.fonts.load('440 72px "Newsreader Variable"', 'Wanade Botman 0123456789'), document.fonts.load('500 16px "Geist Variable"', 'Work About Contact')]).catch(() => {})
    Promise.race([Promise.all([img.decode().catch(() => {}), fonts]), new Promise((r) => setTimeout(r, 2500))]).then(() => {
      loaded = true
    })
    // The static copy of this screen has been up since the page started loading, so the count only
    // takes what is left of 1.2 seconds, and never less than 0.7, so every number is seen to roll
    const t0 = performance.now()
    const span = Math.max(700, 1200 - t0)
    let shown = 0
    let raf = 0
    const timers: number[] = []
    let last = 0
    let k = 0
    const step = (t: number) => {
      // It waits at 90 until the first screen has arrived
      const cap = Math.min(loaded ? 100 : 90, ((t - t0) / span) * 100)
      shown += (cap - shown) * 0.2
      if (cap - shown < 0.5) shown = cap
      setN(Math.floor(shown))
      // The frame flicks to the next project about seven times a second
      if (t - last > 140) {
        last = t
        setFrame(k++ % FLICK.length)
      }
      if (shown >= 100) {
        setDone(true)
        sessionStorage.setItem('wb-seen', '1')
        timers.push(
          window.setTimeout(() => setLift(true), 650),
          window.setTimeout(startHero, 800),
          window.setTimeout(() => setGone(true), 2000),
        )
        return
      }
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
    }
  }, [skip])

  if (gone) return null
  return (
    <div aria-hidden="true" className={`ld fixed inset-0 z-[80] text-ink ${done ? 'is-done' : ''} ${lift ? 'is-lift' : ''}`}>
      {/* Six strips that lift away one after another */}
      <span className="ld-blinds">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} style={{ '--i': i } as CSSProperties} />
        ))}
      </span>

      <div className="ld-ui absolute inset-0">
        <div className="absolute inset-x-5 top-5 flex items-start justify-between gap-6 sm:inset-x-8 sm:top-7">
          <div>
            <p className="ld-line font-display text-[24px] leading-[1.05] font-[400] tracking-[-0.02em] sm:text-[32px]">
              <span style={{ '--d': 0 } as CSSProperties}>Wanade Botman</span>
            </p>
            <p className="ld-line mt-1.5 font-mono text-[12px] text-ink-3">
              <span style={{ '--d': 1 } as CSSProperties}>Full-stack developer</span>
            </p>
          </div>
          <div className="text-right font-mono text-[12px] leading-[1.6] text-ink-3">
            <p className="ld-line">
              <span style={{ '--d': 1 } as CSSProperties}>Portfolio · 2026</span>
            </p>
            <p className="ld-line tabular-nums">
              <span style={{ '--d': 2 } as CSSProperties}>
                Johannesburg <Clock />
              </span>
            </p>
          </div>
        </div>

        {/* The frame: the projects flick past, then it lands on me */}
        <div className="ld-frame absolute top-1/2 left-1/2 w-[min(44vw,240px)] -translate-x-1/2 -translate-y-1/2 sm:w-[min(22vw,260px)]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-paper-2">
            {FLICK.map((src, i) => (
              <img key={src} src={src} alt="" decoding="async" className="absolute inset-0 size-full object-cover" style={{ opacity: !done && frame === i ? 1 : 0 }} />
            ))}
            <img src={FACE} alt="" decoding="async" className="ld-face absolute inset-0 size-full object-cover" />
          </div>
        </div>

        {/* The count travels along the bottom as the page loads: where it stands is how far along it is */}
        <div className="absolute inset-x-5 bottom-3 sm:inset-x-8 sm:bottom-4">
          <p className="ld-count font-display text-[88px] leading-none font-[380] tracking-[-0.04em] tabular-nums sm:text-[160px]" style={{ '--p': n / 100 } as CSSProperties}>
            <span>
              {n}
              <sup className="ml-1 align-top font-mono text-[12px] leading-[2.4] tracking-normal text-ink-3 sm:text-[14px]">%</sup>
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

const STATEMENT = 'I build full-stack web applications, from the database to the interface. Role-based portals, booking systems, dashboards and AI features, built to hold up in production.'

function Statement() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 pt-28 sm:px-8 sm:pt-44">
      <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-8">
        <div data-reveal className="lg:col-span-3 lg:pt-5">
          <div className="lg:sticky lg:top-28">
            <p className="text-[14px] font-[500] tracking-[0.01em] text-ink">What I do</p>
            <p className="mt-3 max-w-[24ch] text-[14px] leading-[1.5] text-ink-3">Capabilities, and the work that proves them</p>
          </div>
        </div>
        <p data-lit className="font-display text-[32px] leading-[1.12] tracking-[-0.025em] text-ink sm:text-[52px] lg:col-span-9 lg:text-[clamp(52px,4.6vw,72px)]">
          {STATEMENT.split(' ').map((w, i) => (
            <Fragment key={i}>
              <span className={`lit-word ${i < 11 ? 'font-[520]' : 'font-[340]'}`} data-i={i}>
                {w}
              </span>{' '}
            </Fragment>
          ))}
        </p>
      </div>

      <Systems />
    </section>
  )
}

function Work({ p, i, total }: { p: Project; i: number; total: number }) {
  const n = (k: number) => String(k).padStart(2, '0')
  return (
    <article
      className="relative flex flex-col overflow-hidden rounded-[24px] bg-paper-2 ring-1 ring-white/[0.06] sm:rounded-[32px]"
    >
      {/* The story */}
      <div className="order-2 flex flex-col p-6 sm:p-8 lg:order-1 lg:w-[38%] lg:p-10">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[12px] text-ink-3 tabular-nums">
            {n(i + 1)} / {n(total)}
          </span>
          <span className="inline-flex items-center gap-2 text-[12px] text-ink-2">
            <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: p.tone }} />
            {p.kind}
          </span>
        </div>
        <h3 className="mt-8 font-display text-[44px] leading-[0.95] font-[440] tracking-[-0.035em] sm:text-[60px] lg:mt-auto lg:text-[clamp(48px,4.4vw,72px)]">{p.name}</h3>
        <p className="mt-4 text-[18px] leading-[1.35] tracking-[-0.01em] text-ink sm:text-[20px]">{p.line}</p>
        <p className="mt-4 text-[15px] leading-[1.6] text-ink-2">{p.text}</p>
        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-ink-3">
          {p.stack.map((t) => (
            <li key={t}>
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-auto lg:pt-8">
          <a href={p.live} target="_blank" rel="noreferrer" className="group/v inline-flex h-11 items-center gap-2 rounded-full bg-ink pr-4 pl-5 text-[14px] font-medium text-paper transition-transform duration-300 active:scale-[0.97]">
            Visit the site
            <span className="grid size-6 place-items-center overflow-hidden rounded-full bg-paper/10">
              <Arrow className="transition-transform duration-500 ease-out-soft group-hover/v:translate-x-[1px] group-hover/v:-translate-y-[1px] group-hover/v:rotate-45" />
            </span>
          </a>
          <a href={p.code} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5 text-[14px] font-medium">
            Read the code <Arrow />
          </a>
        </div>
      </div>

      {/* The screens */}
      <a
        href={p.live}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${p.name} in a new tab`}
        data-reveal-plate
        style={{ backgroundColor: p.tone }}
        className="plate relative order-1 m-2 block aspect-[4/5] overflow-hidden rounded-[16px] sm:aspect-[16/10] sm:rounded-[24px] lg:order-2 lg:m-3 lg:rounded-[20px] lg:ml-0 lg:aspect-auto lg:flex-1"
      >
        <img
          src={p.img}
          alt={p.alt}
          loading="lazy"
          decoding="async"
          className="absolute top-[12%] left-[7%] hidden aspect-[16/10] w-[72%] max-w-none rounded-[12px] object-cover object-top shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] sm:block lg:top-1/2 lg:-translate-y-1/2"
        />
        <span data-vel="-0.06" className="absolute right-[21%] bottom-[-14%] block w-[58%] sm:top-[16%] sm:right-[6%] sm:bottom-auto sm:w-[21%] lg:top-[18%]">
          <img
            src={p.phone}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[390/844] w-full rounded-[22px] object-cover object-top shadow-[0_30px_70px_-20px_rgba(0,0,0,0.55)] outline-[5px] outline-[#0b0b0b] sm:rounded-[28px] sm:outline-[6px]"
          />
        </span>
      </a>
    </article>
  )
}

export default function App() {
  useEffect(() => startMotion(), [])
  useEffect(() => startTouch(), [])
  return (
    <>
      <Loader />
      <Header />
      <Progress />
      <main className="relative z-10 overflow-clip rounded-b-[32px] bg-paper shadow-[0_1px_0_rgba(255,255,255,0.08)] sm:rounded-b-[40px]">
        <HeroEditorial />
        <Statement />

        <section id="work" className="mx-auto max-w-[1600px] scroll-mt-8 px-5 pt-24 sm:px-8 sm:pt-40">
          <div data-reveal className="flex items-center justify-between gap-6">
            <span className="inline-flex items-center gap-2.5 text-[14px] font-[500] text-ink">
              <span aria-hidden="true" className="now-dot" />
              Selected work
            </span>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-2">
              All my repositories <Arrow />
            </a>
          </div>

          <div className="relative mt-10 sm:mt-14">
            <h2 className="font-display text-[50px] leading-[0.94] font-[420] tracking-[-0.04em] sm:text-[88px] lg:text-[clamp(88px,8.6vw,140px)]">
              <span className="line" data-reveal>
                <span className="text-ink-3">Live sites with</span>
              </span>
              <span className="line" data-reveal>
                <span style={{ '--d': 1 } as React.CSSProperties}>real systems behind them</span>
              </span>
            </h2>
            <div data-reveal style={{ '--d': 2 } as React.CSSProperties} className="mt-8 max-w-[340px] lg:absolute lg:top-[calc(clamp(88px,8.6vw,140px)*0.36)] lg:right-0 lg:mt-0">
              <p className="text-[18px] leading-[1.5] text-ink-2 sm:text-[18px]">Live projects of my own, each with its code open on GitHub</p>
            </div>
          </div>
          <div className="mt-16 flex flex-col gap-6 sm:mt-24 lg:hidden">
            {PROJECTS.map((p, i) => (
              <Work key={p.name} p={p} i={i} total={PROJECTS.length} />
            ))}
          </div>
          <div className="lg:-mt-6">
            <Showcase />
          </div>

          <div className="mt-32 sm:mt-48">
            <div data-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div>
                <span className="inline-flex items-center gap-2.5 text-[14px] font-[500] text-ink">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-3" />
                  Earlier work
                </span>
                <h2 className="mt-6 max-w-[24ch] font-display text-[36px] text-balance leading-[1.02] font-[420] tracking-[-0.03em] text-ink sm:text-[52px]">
                  <span className="text-ink-3">Where I started,</span> in plain HTML, CSS and JavaScript
                </h2>
              </div>
              <p className="max-w-[34ch] text-[15px] leading-[1.5] text-ink-2 sm:text-[18px] lg:pb-2 lg:text-right">Six sites from before the projects above, each live on GitHub Pages with its code open</p>
            </div>
            <div className="mt-12 sm:mt-16">
              <Earlier />
            </div>
          </div>
        </section>

        <About />
      </main>
      <Contact />
    </>
  )
}
