import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { EMAIL, GITHUB, LINKEDIN } from './data'
import { Clock, Words } from './About'
import { Arrow } from './Arrow'
import { siGithub, siGmail } from 'simple-icons'

// LinkedIn left simple-icons, so its mark is drawn here
const LINKEDIN_PATH =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'

const LEAD = "I'm open to web development, software engineering and IT roles"
const REST = 'in Johannesburg or remote'
const AT = EMAIL.indexOf('@')
const YEAR = new Date().getFullYear()

const LINKS = [
  { label: 'GitHub', value: 'WanadeBotman', href: GITHUB, external: true, path: siGithub.path, brand: '#edebe6', on: '#0f0f0e' },
  { label: 'LinkedIn', value: 'wanadebotman', href: LINKEDIN, external: true, path: LINKEDIN_PATH, brand: '#0a66c2', on: '#ffffff' },
  { label: 'Email', value: 'Send an email', href: `mailto:${EMAIL}`, external: false, path: siGmail.path, brand: '#d93025', on: '#ffffff' },
]

function CopyIcon({ done }: { done: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {done ? (
        <path d="M5 12.5 10 17.5 19 7" />
      ) : (
        <>
          <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
          <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
        </>
      )}
    </svg>
  )
}

export function Contact() {
  const root = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const el = root.current
    if (!el) return
    // The spotlight follows the pointer inside each card
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('[data-spot]')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    el.addEventListener('pointermove', onMove, { passive: true })

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    // The Copy email button leans toward the pointer when it comes near
    const magnet = el.querySelector<HTMLElement>('[data-magnet]')
    const onMagnet = (e: PointerEvent) => {
      if (!magnet) return
      const r = magnet.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      const near = Math.hypot(dx, dy) < 140
      magnet.style.translate = near ? `${(dx * 0.22).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px` : '0 0'
    }
    if (magnet && fine && !calm) el.addEventListener('pointermove', onMagnet, { passive: true })

    // As the page lifts off the footer, its content rises out from underneath
    const rise = el.querySelector<HTMLElement>('[data-rise]')
    const main = document.querySelector('main')
    // The section plays its entrance once the page has lifted far enough to show it
    let opened = false
    const open = () => {
      opened = true
      el.querySelectorAll('[data-ct]').forEach((n) => n.classList.add('is-in'))
    }
    if (calm) open()
    let raf = 0
    const tick = () => {
      raf = 0
      if (!rise || !main) return
      const vh = window.innerHeight
      const span = Math.min(vh, el.offsetHeight)
      const p = Math.min(1, Math.max(0, (vh - main.getBoundingClientRect().bottom) / span))
      rise.style.transform = `translate3d(0, ${((p - 1) * 140).toFixed(1)}px, 0)`
      rise.style.opacity = (0.25 + p * 0.75).toFixed(3)
      el.style.setProperty('--fp', p.toFixed(3))
      if (p > 0.3 && !opened) open()
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    if (!calm) {
      tick()
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll)
    }

    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointermove', onMagnet)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(id)
  }, [copied])

  const copy = () => {
    navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true), () => {})
  }

  const lead = LEAD.split(' ').length

  return (
    <footer ref={root} id="contact" className="sticky bottom-0 z-0 bg-night text-ink">
      <div data-rise className="mx-auto flex min-h-[min(100svh,960px)] max-w-[1600px] flex-col px-5 pt-28 pb-8 will-change-transform sm:px-8 sm:pt-36">
        <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-20">
          <div>
            <span data-ct className="inline-flex items-center gap-2.5 text-[14px] font-[500] text-ink">
              <span aria-hidden="true" className="now-dot" />
              Open to roles
            </span>
            <p data-ct aria-label={`${LEAD} ${REST}`} className="ab-words mt-6 max-w-[22ch] font-display text-[34px] leading-[1.08] font-[400] tracking-[-0.025em] text-balance sm:text-[52px] lg:text-[60px]">
              <span aria-hidden="true">
                <Words text={LEAD} from={0} />
                <Words text={REST} from={lead} className="text-ink-3" />
              </span>
            </p>
          </div>

          <dl data-ct style={{ '--d': 2 } as CSSProperties} className="grid grid-cols-2 gap-3 lg:pb-2">
            <div data-spot className="about-card rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-white/[0.07]">
              <dt className="font-mono text-[12px] text-ink-3">Based in</dt>
              <dd className="mt-3 text-[18px] font-medium">Johannesburg</dd>
            </div>
            <div data-spot className="about-card rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-white/[0.07]">
              <dt className="font-mono text-[12px] text-ink-3">Local time</dt>
              <dd className="mt-3 text-[18px] font-medium">
                <Clock /> <span className="text-ink-3">SAST</span>
              </dd>
            </div>
          </dl>
        </div>

        <div data-ct style={{ '--d': 3 } as CSSProperties} className="mt-16 flex flex-col gap-6 sm:mt-24 xl:flex-row xl:items-end xl:justify-between">
          <a href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`} className="ct-mail group block w-fit max-w-full">
            <span className="mb-4 flex items-center gap-2 font-mono text-[12px] text-ink-3 sm:mb-5">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              Write to me
            </span>
            <span aria-hidden="true" className="flex items-end gap-[0.18em] font-display text-[6.4vw] leading-[1] font-[400] tracking-[-0.035em] whitespace-nowrap sm:text-[6vw] 2xl:text-[94px]">
              <span>
                {[...EMAIL].map((c, i) => (
                  <span key={i} className={i >= AT ? 'ct-ch ct-dom' : 'ct-ch'}>
                    <span style={{ '--i': i } as CSSProperties}>{c}</span>
                  </span>
                ))}
              </span>
              <span className="ct-go mb-[0.14em] grid size-[0.62em] shrink-0 place-items-center rounded-full bg-ink text-night">
                <Arrow className="!size-[0.36em]" />
              </span>
            </span>
            <span className="relative mt-4 block h-px bg-white/[0.12] sm:mt-5">
              <span className="ct-line absolute inset-x-0 -top-px block h-[3px] rounded-full bg-ink" />
            </span>
          </a>
          <button
            type="button"
            onClick={copy}
            data-magnet
            className="ct-copy inline-flex h-11 w-fit shrink-0 items-center gap-2.5 rounded-full bg-ink pr-5 pl-4 text-[15px] font-medium text-night transition-[transform,background-color] duration-300 ease-out-soft hover:bg-white active:scale-[0.97] xl:mb-5"
          >
            <span key={copied ? 'done' : 'copy'} className="ct-swap">
              <CopyIcon done={copied} />
            </span>
            <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
          </button>
        </div>

        <ul className="mt-12 grid gap-3 sm:mt-16 sm:grid-cols-3">
          {LINKS.map((l, i) => (
            <li key={l.label} data-ct style={{ '--d': 4 + i } as CSSProperties}>
              <a
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                data-spot
                style={{ '--brand': l.brand, '--on': l.on } as CSSProperties}
                className="ct-link about-card group relative flex h-full items-center justify-between gap-4 rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-white/[0.07] sm:p-6"
              >
                <span aria-hidden="true" className="ct-fill" />
                <span className="relative z-[1] flex min-w-0 items-center gap-4">
                  <span aria-hidden="true" className="ct-logo grid size-12 shrink-0 place-items-center rounded-[12px] bg-white/[0.05] ring-1 ring-white/[0.08]">
                    <svg viewBox="0 0 24 24" className="size-[22px]" fill="currentColor">
                      <path d={l.path} />
                    </svg>
                  </span>
                  <span className="min-w-0">
                  <span className="ct-label block font-mono text-[12px] text-ink-3">{l.label}</span>
                  <span className="mt-1.5 block truncate text-[18px] font-medium sm:text-[20px]">{l.value}</span>
                  </span>
                </span>
                <span className="ct-arrow relative z-[1] grid size-10 shrink-0 place-items-center rounded-full text-[15px] ring-1 ring-white/[0.12]">
                  <Arrow className="transition-transform duration-500 ease-out-soft group-hover:rotate-45" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-10 pt-20 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div data-ct style={{ '--d': 7 } as CSSProperties}>
            <a href="#top" data-to="top" aria-label="Wanade Botman, back to the top" className="ft-name inline-block font-display text-[24px] leading-none font-[400] tracking-[-0.02em] sm:text-[28px]">
              <span aria-hidden="true">
                {[...'Wanade Botman'].map((c, i) => (
                  <span key={i} style={{ '--i': i } as CSSProperties}>
                    {c === ' ' ? '\u00a0' : c}
                  </span>
                ))}
              </span>
            </a>
            <p className="mt-3 font-mono text-[12px] leading-[1.6] text-ink-3">
              © {YEAR} Wanade Botman
              <span className="block">Built with React, TypeScript and Tailwind CSS</span>
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 sm:contents">
          <nav data-ct style={{ '--d': 8 } as CSSProperties} aria-label="Footer" className="flex gap-5 text-[14px] font-medium sm:mb-1 sm:gap-6">
            <a href="#work" data-to="work" className="link-light text-ink-2 transition-colors hover:text-ink">
              Work
            </a>
            <a href="#about" data-to="about" className="link-light text-ink-2 transition-colors hover:text-ink">
              About
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="link-light text-ink-2 transition-colors hover:text-ink">
              Repositories
            </a>
          </nav>

          <a data-ct style={{ '--d': 9 } as CSSProperties} href="#top" data-to="top" className="ft-top group inline-flex w-fit items-center gap-4 text-[14px] font-medium text-ink-2 transition-colors hover:text-ink">
            <span className="sr-only sm:not-sr-only">Back to the top</span>
            <span className="relative grid size-12 shrink-0 place-items-center sm:size-14">
              <svg viewBox="0 0 56 56" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
                <circle cx="28" cy="28" r="27" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="1" />
                <circle cx="28" cy="28" r="27" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="ft-ring" />
              </svg>
              <span className="ft-fill absolute inset-1 rounded-full bg-ink" />
              <span className="ft-arrow relative block size-4 overflow-hidden">
                <svg viewBox="0 0 16 16" aria-hidden="true" className="block size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
                </svg>
                <svg viewBox="0 0 16 16" aria-hidden="true" className="block size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
                </svg>
              </span>
            </span>
          </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
