import { useEffect, useRef, useState } from 'react'
import { Arrow } from './Arrow'
import { PROJECTS } from './data'

const N = PROJECTS.length
const n = (k: number) => String(k).padStart(2, '0')
const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')
const clamp = (v: number) => Math.min(1, Math.max(0, v))

/**
 * Desktop only: the section pins to the screen while you scroll through it.
 * Each project's screens wipe up over the one before, and the story on the left changes in place.
 */
export function Showcase() {
  const wrap = useRef<HTMLDivElement>(null)
  const plates = useRef<(HTMLAnchorElement | null)[]>([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = -1
    const frame = () => {
      raf = 0
      const el = wrap.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const range = r.height - window.innerHeight
      const p = clamp(-r.top / range) * (N - 1)
      el.style.setProperty('--p', ((p + 1) / N).toFixed(4))
      let now = 0
      plates.current.forEach((plate, i) => {
        if (!plate) return
        // Plate i wipes in over the stretch just before its own stop
        let t = i === 0 ? 1 : clamp((p - (i - 1) - 0.2) / 0.6)
        if (still) t = t > 0.5 ? 1 : 0
        const next = i + 1 < N ? clamp((p - i - 0.2) / 0.6) : 0
        plate.style.setProperty('--t', t.toFixed(4))
        plate.style.setProperty('--under', (still ? 0 : next).toFixed(4))
        if (t > 0.5) now = i
      })
      if (now !== last) setActive((last = now))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    frame()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={wrap} className="show relative hidden lg:block" style={{ height: `${N * 100}svh` }}>
      {/* Scroll stops, one per project, so the index can jump straight to one */}
      {PROJECTS.map((p, i) => (
        <span key={p.name} id={`work-${i + 1}`} aria-hidden="true" className="absolute left-0 h-px w-px" style={{ top: `${i * 100}svh` }} />
      ))}

      <div className="sticky top-0 grid h-svh grid-cols-12 gap-x-8 pt-[96px] pb-8">
        {/* The story */}
        <div className="col-span-5 flex min-h-0 flex-col xl:col-span-4">
          <ol className="show-index relative flex flex-col gap-1 pl-6">
            <span aria-hidden="true" className="absolute top-1 bottom-1 left-0 w-px bg-white/[0.08]">
              <span className="show-rail absolute inset-x-0 top-0 block h-full origin-top bg-ink" />
            </span>
            {PROJECTS.map((p, i) => (
              <li key={p.name}>
                <a
                  href={`#work-${i + 1}`}
                  data-to={`work-${i + 1}`}
                  aria-current={i === active ? 'true' : undefined}
                  className={`group flex items-baseline gap-4 py-1 transition-colors duration-500 ${i === active ? 'text-ink' : 'text-ink-3 hover:text-ink-2'}`}
                >
                  <span className="w-6 font-mono text-[12px] tabular-nums">{n(i + 1)}</span>
                  <span className="font-display text-[clamp(28px,2.6vw,40px)] leading-[1.1] font-[420] tracking-[-0.03em]">{p.name}</span>
                </a>
              </li>
            ))}
          </ol>

          <div className="relative mt-auto min-h-[340px]">
            {PROJECTS.map((p, i) => (
              <div key={p.name} inert={i !== active} className={`show-story absolute inset-x-0 bottom-0 ${i === active ? 'is-on' : ''}`}>
                <span className="inline-flex items-center gap-2 text-[14px] text-ink-2">
                  <span aria-hidden="true" className="size-2 rounded-full ring-1 ring-white/20" style={{ backgroundColor: p.tone }} />
                  {p.kind}
                </span>
                <p className="mt-4 max-w-[22ch] text-[clamp(24px,2vw,30px)] leading-[1.2] tracking-[-0.02em] text-ink">{p.line}</p>
                <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.6] text-ink-2">{p.text}</p>
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-ink-3">
                  {p.stack.map((t) => (
                    <li key={t}>
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex items-center gap-6">
                  <a href={p.live} target="_blank" rel="noreferrer" className="group/v inline-flex h-11 items-center gap-2 rounded-full bg-ink pr-4 pl-5 text-[14px] font-medium text-paper transition-transform duration-300 active:scale-[0.97]">
                    Visit the site
                    <span className="grid size-6 place-items-center rounded-full bg-paper/10">
                      <Arrow className="transition-transform duration-500 ease-out-soft group-hover/v:rotate-45" />
                    </span>
                  </a>
                  <a href={p.code} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5 text-[14px] font-medium">
                    Read the code <Arrow />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The screens */}
        <div data-reveal-plate className="stage relative col-span-7 min-h-0 overflow-hidden rounded-[28px] bg-paper-2 xl:col-span-8">
          {PROJECTS.map((p, i) => (
            <a
              key={p.name}
              ref={(el) => {
                plates.current[i] = el
              }}
              href={p.live}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="show-plate absolute inset-0 block overflow-hidden"
              style={{ backgroundColor: p.tone, zIndex: i }}
            >
              <span className="show-shot absolute inset-0 block">
                <img
                  src={p.img}
                  alt={p.alt}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="absolute top-1/2 left-[7%] aspect-[16/10] w-[70%] max-w-none -translate-y-1/2 rounded-[12px] object-cover object-top shadow-[0_30px_80px_-24px_rgba(0,0,0,0.5)]"
                />
                <span className="show-phone absolute top-[14%] right-[6%] block w-[21%]">
                  <img
                    src={p.phone}
                    alt=""
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="aspect-[390/844] w-full rounded-[28px] object-cover object-top shadow-[0_30px_70px_-20px_rgba(0,0,0,0.55)] outline-[6px] outline-[#0b0b0b]"
                  />
                </span>
              </span>
              <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-[8px] bg-black/70 px-3 py-2 font-mono text-[12px] text-white/85 backdrop-blur-md">
                <span aria-hidden="true" className="now-dot" />
                {host(p.live)}
              </span>
              <span aria-hidden="true" className="show-dim pointer-events-none absolute inset-0 bg-black" />
            </a>
          ))}
          <span className="pointer-events-none absolute top-5 right-5 z-20 rounded-[8px] bg-black/70 px-3 py-1.5 font-mono text-[12px] text-white/85 tabular-nums backdrop-blur-md">
            {n(active + 1)} / {n(N)}
          </span>
        </div>
      </div>
    </div>
  )
}
