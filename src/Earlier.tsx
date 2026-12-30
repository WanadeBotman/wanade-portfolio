import { Arrow } from './Arrow'
import { EARLIER, GITHUB } from './data'

const site = (repo: string) => `https://wanadebotman.github.io/${repo}/`
const n = (i: number) => String(i + 1).padStart(2, '0')

/** The first projects: one card each, with the live site on a panel in its own colour */
export function Earlier() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {EARLIER.map((e, i) => (
        <li key={e.repo} data-reveal style={{ '--d': i % 3 } as React.CSSProperties} className="early-card flex flex-col rounded-[20px] bg-paper-2 p-2 ring-1 ring-white/[0.06]">
          <a
            href={site(e.repo)}
            target="_blank"
            rel="noreferrer"
            aria-label={`${e.name}, open the live site`}
            className="early-panel relative block aspect-[16/11] overflow-hidden rounded-[12px]"
            style={{ backgroundColor: e.tone }}
          >
            <img
              src={e.img}
              alt={`${e.name} home page`}
              loading="lazy"
              decoding="async"
              width={1280}
              height={800}
              className="early-shot absolute top-[15%] left-[9%] aspect-[16/10] w-full max-w-none rounded-[8px] object-cover [object-position:0_0] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.55)]"
            />
          </a>

          <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
            <div className="flex items-center justify-between font-mono text-[12px] text-ink-3 tabular-nums">
              <span className="inline-flex items-center gap-2 text-ink-2">
                <span aria-hidden="true" className="size-1.5 rounded-full" style={{ backgroundColor: e.dot ?? e.tone }} />
                {e.kind}
              </span>
              <span>{n(i)}</span>
            </div>
            <h3 className="mt-3 font-display text-[24px] leading-[1.1] font-[420] tracking-[-0.02em] text-ink">{e.name}</h3>
            <p className="mt-1.5 text-[14px] leading-[1.5] text-pretty text-ink-2">{e.text}</p>

            <div className="mt-auto flex items-center gap-2 pt-5">
              <a href={site(e.repo)} target="_blank" rel="noreferrer" className="early-btn inline-flex h-8 items-center gap-1.5 rounded-full bg-ink px-3.5 text-[12px] font-medium text-paper">
                Live site <Arrow />
              </a>
              <a href={`${GITHUB}/${e.repo}`} target="_blank" rel="noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium text-ink-2 ring-1 ring-white/[0.12] transition-colors duration-300 hover:text-ink hover:ring-white/30">
                Code <Arrow />
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
