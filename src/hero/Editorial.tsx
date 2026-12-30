import { useRef } from 'react'
import { PROJECTS } from '../data'
import { Portrait } from '../Portrait'
import { Clock } from './Clock'

/** Letters that rise one after another, and grow heavier as the cursor comes near (see motion.ts). */
function Word({ text, base, tone }: { text: string; base: number; tone: 'first' | 'last' }) {
  return (
    <span className={`block name-${tone}`}>
      <span className="chars" aria-hidden="true" style={{ '--base': `${base}ms` } as React.CSSProperties}>
        {[...text].map((c, i) => (
          <span key={i} data-c={c} style={{ '--i': i } as React.CSSProperties}>
            {c}
          </span>
        ))}
      </span>
    </span>
  )
}

/*
  The editorial hero: text on the left, the portrait as a lit print on the right.
  The section is taller than the screen, so it stays pinned while scrolling turns the portrait into code.
*/
export function HeroEditorial() {
  const zone = useRef<HTMLDivElement>(null)
  return (
    <section id="top" data-hero="pin" className="relative h-[200svh]">
      <div ref={zone} className="sticky top-0 h-svh min-h-[600px] touch-pan-y overflow-hidden wide:min-h-[420px]">
        <div className="mx-auto flex h-full max-w-[1600px] flex-col gap-5 px-5 pt-20 pb-5 sm:px-8 wide:grid wide:grid-cols-12 wide:gap-8 wide:pt-24 wide:pb-8">
          {/* Left column: what I do, then the name, set large and low */}
          <div data-hero="name" className="flex flex-col justify-between gap-6 wide:col-span-7 wide:pb-1">
            <div data-hero="copy" className="order-2 wide:order-1">
              {/* The details line, set like the credits on a magazine page */}
              <dl className="hidden grid-cols-3 gap-6 wide:grid">
                {(
                  [
                    ['Role', <>Junior <span className="whitespace-nowrap">full-stack</span> developer</>, 1100],
                    ['Based in', <>Johannesburg <span className="ml-1 align-[0.12em] font-sans text-[12px] tracking-normal text-ink-3 tabular-nums"><Clock /></span></>, 1180],
                    ['Status', <><span aria-hidden="true" className="now-dot mr-2.5 inline-block align-[0.2em]" />Open to developer roles</>, 1260],
                  ] as const
                ).map(([k, v, d]) => (
                  <div key={k} className="enter-rise" style={{ animationDelay: `${d}ms` }}>
                    <dt className="font-mono text-[12px] text-ink-3">{k}</dt>
                    <dd className="mt-2 font-display text-[19px] leading-[1.2] font-[400] tracking-[-0.01em] text-balance text-ink xl:text-[21px]">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="enter-rise flex items-center gap-2 text-[14px] text-ink-2 [animation-delay:1100ms] wide:hidden">
                <span aria-hidden="true" className="now-dot" />
                Open to developer roles
              </p>
              {/* A headline that says what I do, and a short line on where I do it */}
              <h2 className="enter-rise mt-4 max-w-[620px] font-display text-[24px] leading-[1.06] font-[420] tracking-[-0.03em] text-balance text-ink [animation-delay:1350ms] sm:text-[32px] wide:mt-10 wide:text-[clamp(28px,min(3vw,4.8svh),46px)] [@media(max-height:760px)]:wide:mt-6">
                I build web apps end to end, <span className="text-ink-2">from the database to the screen</span>
              </h2>
              <p className="enter-rise mt-3 max-w-[480px] text-[14px] leading-[1.6] text-pretty text-ink-2 [animation-delay:1450ms] sm:text-[15px] wide:mt-5">
                By day, production healthcare platforms at Unitac Solutions. Alongside that, live projects of my own, from booking systems to budgeting apps.
              </p>
              <div className="enter-rise mt-6 flex items-center gap-6 text-[14px] [animation-delay:1550ms] wide:mt-8 [@media(max-height:760px)]:wide:mt-6">
                <a href="#work" data-to="work" className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-ink pr-4 pl-5 font-medium text-paper transition-colors hover:bg-white">
                  See the work
                  <span aria-hidden="true" className="relative inline-flex size-5 overflow-hidden">
                    <svg viewBox="0 0 16 16" className="absolute inset-0 m-auto size-3.5 transition-transform duration-500 ease-out-soft group-hover:translate-y-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <svg viewBox="0 0 16 16" className="absolute inset-0 m-auto size-3.5 -translate-y-5 transition-transform duration-500 ease-out-soft group-hover:translate-y-0" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
                <a href="#contact" data-to="contact" className="link font-medium text-ink">
                  Get in touch
                </a>
              </div>
              {/* The live work, one link each, marked with the colour of its site */}
              <div className="mt-10 hidden wide:block [@media(max-height:960px)]:wide:hidden">
                <p className="enter-fade font-mono text-[12px] text-ink-3 [animation-delay:1700ms]">Live now</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {PROJECTS.map((p, i) => (
                    <li key={p.name} className="enter-rise" style={{ animationDelay: `${1750 + i * 70}ms` }}>
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="link inline-flex items-center gap-2 text-[14px] text-ink-2 transition-colors hover:text-ink"
                      >
                        <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: p.tone }} />
                        {p.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <h1 aria-label="Wanade Botman" className="order-1 font-display text-[min(25vw,15svh)] leading-[0.82] font-[440] tracking-[-0.05em] text-ink wide:order-2 wide:-ml-[0.04em] wide:text-[min(calc((min(100vw,1600px)-64px)*0.57/3.55),22svh)] wide:pt-[0.14em] relative" data-name>
              <Word text="Wanade" base={600} tone="first" />
              <Word text="Botman" base={760} tone="last" />
              {/* The same lens as the portrait: inside it the surname is written in code */}
              <span aria-hidden="true" data-name-lens className="name-lens" />
            </h1>
          </div>

          {/* Right column: the portrait as a print, lit from behind, with the live code inside it */}
          <figure
            className="plate-in relative min-h-0 flex-1 overflow-hidden rounded-[20px] bg-paper-2 wide:col-span-5 wide:rounded-[24px]"
            style={{ transform: 'perspective(1400px) rotateY(calc(var(--px,0) * -2.2deg)) rotateX(calc(var(--py,0) * 1.6deg))' }}
          >
            <div aria-hidden="true" className="plate-light pointer-events-none absolute inset-0" />
            <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between font-mono text-[12px] text-ink-3 sm:inset-x-5 sm:top-5">
              <span className="enter-fade [animation-delay:1500ms] wide:hidden">
                Johannesburg <Clock />
              </span>
              <span data-hero="hint" className="enter-fade hidden [animation-delay:3400ms] sm:inline wide:ml-auto">
                <span aria-hidden="true" className="mr-2 inline-block size-[9px] -translate-y-px rounded-full border border-current align-middle" />
                <span className="[@media(hover:none)]:hidden">Move over the photo</span>
                <span className="hidden [@media(hover:none)]:inline">Touch the photo</span>
              </span>
            </div>
            <div data-hero="portrait" className="emerge absolute inset-x-0 bottom-0 flex h-[95%] justify-center will-change-transform">
              <Portrait zone={zone} />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-paper-2 to-transparent" />
            {/* A fine edge, as if the print was mounted */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/[0.07] ring-inset" />
            <figcaption className="sr-only">Wanade Botman. Move over the photo, or scroll, to see it redrawn in code.</figcaption>
            <p data-hero="caption" className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-[8px] bg-paper/80 px-3 py-2 font-mono text-[12px] whitespace-nowrap text-ink-2 opacity-0 backdrop-blur-md sm:bottom-5 sm:text-[12px]">
              React · TypeScript · Node.js · PostgreSQL
            </p>
          </figure>
        </div>
      </div>
    </section>
  )
}
