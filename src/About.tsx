import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { EDUCATION, EXPERIENCE, STACK, WORK_PROJECTS, type Role } from './data'
import { Tools } from './Tools'

const LEAD = "I'm a junior full-stack developer at Unitac Solutions,"
const REST = 'building production healthcare web apps end to end'

/** Each word rises out of its own mask, one after another */
export function Words({ text, from, className }: { text: string; from: number; className?: string }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <span className="ab-w">
            <span className={className} style={{ '--i': from + i } as CSSProperties}>
              {w}
            </span>
          </span>{' '}
        </span>
      ))}
    </>
  )
}

/** Johannesburg time, so a visitor knows when I'm likely to reply */
export function Clock() {
  const fmt = () => new Intl.DateTimeFormat('en-ZA', { timeZone: 'Africa/Johannesburg', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 15_000)
    return () => window.clearInterval(id)
  }, [])
  return <span className="tabular-nums">{t}</span>
}

function Group({ label, count, children }: { label: string; count: number; children: ReactNode }) {
  return (
    <div className="mt-16 sm:mt-20">
      <div data-reveal className="flex items-baseline justify-between font-mono text-[12px] text-ink-3">
        <p className="text-[14px]">{label}</p>
        <p className="tabular-nums">{String(count).padStart(2, '0')}</p>
      </div>
      <div className="mt-5">{children}</div>
    </div>
  )
}

function Timeline({ label, items }: { label: string; items: Role[] }) {
  return (
    <Group label={label} count={items.length}>
      <ol className="flex flex-col gap-3">
        {items.map((r) => {
          const now = r.when.endsWith('now')
          return (
            <li key={r.title} data-reveal data-spot className="about-card rounded-[20px] bg-paper-2 p-6 ring-1 ring-white/[0.06] sm:p-8">
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div>
                  <h3 className="text-[20px] leading-[1.25] font-medium tracking-[-0.02em] text-ink sm:text-[24px]">{r.title}</h3>
                  <p className="mt-1 text-[15px] text-ink-2">{r.place}</p>
                </div>
                <p className={`flex shrink-0 items-center gap-2.5 font-mono text-[12px] sm:pt-1.5 ${now ? 'text-ink-2' : 'text-ink-3'}`}>
                  {now && <span aria-hidden="true" className="now-dot" />}
                  {r.when}
                </p>
              </div>
              <ul className="mt-6 flex flex-col gap-3">
                {r.points.map((pt, j) => (
                  <li key={pt} style={{ '--j': j } as CSSProperties} className="ab-pt relative max-w-[64ch] pl-5 text-[15px] leading-[1.6] text-pretty text-ink-2 before:absolute before:top-[0.7em] before:left-0.5 before:size-1 before:rounded-full before:bg-ink-3">
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
    </Group>
  )
}

export function About() {
  const root = useRef<HTMLElement>(null)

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

    // The photo shifts a few pixels against the cursor, like looking past the glass
    const photo = el.querySelector<HTMLElement>('[data-photo]')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onPhoto = (e: PointerEvent) => {
      if (!photo) return
      const r = photo.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      photo.style.setProperty('--px', `${(-px * 16).toFixed(1)}px`)
      photo.style.setProperty('--py', `${(-py * 16).toFixed(1)}px`)
    }
    const offPhoto = () => {
      photo?.style.setProperty('--px', '0px')
      photo?.style.setProperty('--py', '0px')
    }
    if (photo && fine && !calm) {
      photo.addEventListener('pointermove', onPhoto)
      photo.addEventListener('pointerleave', offPhoto)
    }

    return () => {
      photo?.removeEventListener('pointermove', onPhoto)
      photo?.removeEventListener('pointerleave', offPhoto)
      el.removeEventListener('pointermove', onMove)
    }
  }, [])

  const lead = LEAD.split(' ').length

  return (
    <section ref={root} id="about" className="mx-auto max-w-[1600px] scroll-mt-8 px-5 py-24 sm:px-8 sm:py-40">
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <figure className="lg:sticky lg:top-28 lg:self-start">
          <div data-reveal-plate data-photo className="ab-photo relative overflow-hidden rounded-[20px] bg-paper-2">
            <div className="ab-photo-img">
              <img src="/img/about.webp" alt="Wanade Botman leaning against a glass wall, with his reflection beside him" width={1438} height={1798} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
            <span aria-hidden="true" className="ab-blinds">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} style={{ '--i': i } as CSSProperties} />
              ))}
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/[0.07] ring-inset" />
          </div>
          <figcaption data-reveal className="mt-4 flex items-start justify-between gap-4 px-1">
            <div className="min-w-0">
              <p className="text-[15px] leading-tight font-medium text-ink">Wanade Botman</p>
              <p className="mt-1.5 truncate text-[14px] leading-tight text-ink-2">Full-stack developer, Unitac Solutions</p>
            </div>
            <p className="shrink-0 text-right font-mono text-[12px] leading-tight text-ink-3">
              Johannesburg
              <span className="mt-1.5 block text-ink-2 tabular-nums">
                <Clock />
              </span>
            </p>
          </figcaption>
        </figure>

        <div>
          <span data-reveal className="inline-flex items-center gap-2.5 text-[14px] font-[500] text-ink">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-3" />
            About
          </span>
          <p data-reveal aria-label={`${LEAD} ${REST}`} className="ab-words mt-6 font-display text-[32px] leading-[1.1] font-[400] tracking-[-0.025em] text-balance sm:text-[44px] lg:text-[52px]">
            <span aria-hidden="true">
              <Words text={LEAD} from={0} />
              <Words text={REST} from={lead} className="text-ink-3" />
            </span>
          </p>
          <p data-reveal style={{ '--d': 4 } as CSSProperties} className="mt-8 max-w-[600px] text-[18px] leading-[1.65] text-pretty text-ink-2">
            React, TypeScript and Next.js on the front, with Node.js, Supabase and PostgreSQL behind them. I joined Unitac through a learnership in January 2026 and was hired in March. Outside work I build the projects above, because when I have an idea, I like to turn it into a working system.
          </p>

          <Timeline label="Experience" items={EXPERIENCE} />
          <Timeline label="Projects at work" items={WORK_PROJECTS} />

          <Group label="Education" count={EDUCATION.length}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {EDUCATION.map((e, i) => (
                <li key={e.title} data-reveal data-spot style={{ '--d': i } as CSSProperties} className="about-card flex flex-col rounded-[20px] bg-paper-2 p-6 ring-1 ring-white/[0.06]">
                  <p className="font-mono text-[12px] text-ink-3">{e.when}</p>
                  <h3 className="mt-8 text-[18px] leading-[1.3] font-medium tracking-[-0.015em] text-ink">{e.title}</h3>
                  <p className="mt-1 text-[15px] text-ink-2">{e.place}</p>
                </li>
              ))}
            </ul>
          </Group>

          <Group label="Tools I use" count={STACK.reduce((n, [, t]) => n + t.length, 0)}>
            <Tools />
          </Group>
        </div>
      </div>
    </section>
  )
}
