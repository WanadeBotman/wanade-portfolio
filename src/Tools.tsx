import type { CSSProperties, ReactNode } from 'react'
import {
  siAnthropic, siExpress, siFigma, siFramer, siGit, siGithub, siJavascript, siMysql, siNetlify, siNextdotjs,
  siNodedotjs, siPostgresql, siPostman, siReact, siSupabase, siTailwindcss, siTypescript, siVercel, siVite, siVitest,
  type SimpleIcon,
} from 'simple-icons'
import { STACK } from './data'

type Logo = { brand: SimpleIcon; hex?: string; motion?: string } | { line: ReactNode; hex: string; motion?: string }

/** Line icons for the items that are not brands, drawn on the same 24 grid */
const line = (d: ReactNode) => d

const LOGOS: Record<string, Logo> = {
  React: { brand: siReact, motion: 'spin' },
  'Next.js': { brand: siNextdotjs },
  Vite: { brand: siVite, motion: 'zap' },
  TypeScript: { brand: siTypescript },
  JavaScript: { brand: siJavascript },
  'Tailwind CSS': { brand: siTailwindcss, motion: 'wave' },
  'Framer Motion': { brand: siFramer, motion: 'zap' },
  'Node.js': { brand: siNodedotjs },
  Express: { brand: siExpress },
  'REST APIs': { line: line(<><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1" /><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" /></>), hex: '#edebe6', motion: 'breathe' },
  'Bearer-token auth': { line: line(<><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" /><circle cx="16.5" cy="7.5" r=".5" fill="currentColor" /></>), hex: '#e0ad4f', motion: 'turn' },
  Supabase: { brand: siSupabase, motion: 'zap' },
  PostgreSQL: { brand: siPostgresql },
  MySQL: { brand: siMysql },
  'Netlify Functions': { brand: siNetlify, hex: '#00c7b7' },
  'Anthropic API': { brand: siAnthropic },
  'Multi-turn conversations': { line: line(<><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" /><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" /></>), hex: '#d97757' },
  'Structured decision output': { line: line(<><circle cx="12" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" /><path d="M18 9v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9" /><path d="M12 12v3" /></>), hex: '#d97757' },
  Git: { brand: siGit },
  GitHub: { brand: siGithub },
  Vercel: { brand: siVercel },
  Netlify: { brand: siNetlify, hex: '#00c7b7' },
  Postman: { brand: siPostman, motion: 'fly' },
  Vitest: { brand: siVitest, hex: '#7cc142', motion: 'zap' },
  Figma: { brand: siFigma },
  'Agile and Scrum': { line: line(<><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></>), hex: '#edebe6', motion: 'spin-once' },
  'Code review': { line: line(<><circle cx="18" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><path d="M13 6h3a2 2 0 0 1 2 2v7" /><path d="M6 9v12" /></>), hex: '#edebe6' },
}

/** Brand colours too dark to read on the card light up in off-white instead */
function tone(hex: string) {
  const [r, g, b] = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.12 ? '#edebe6' : hex
}

function Icon({ logo }: { logo: Logo }) {
  if ('brand' in logo)
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-full" fill="currentColor">
        <path d={logo.brand.path} />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-full" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      {logo.line}
    </svg>
  )
}

export function Tools() {
  return (
    <dl data-spot className="about-card rounded-[20px] bg-paper-2 p-2 ring-1 ring-white/[0.06]">
      {STACK.map(([group, items], i) => (
        <div key={group} data-reveal style={{ '--d': i } as CSSProperties} className="grid gap-3 rounded-[12px] p-4 sm:grid-cols-[168px_1fr] sm:gap-6 sm:p-5">
          <dt className="text-[15px] font-medium text-ink sm:pt-2">{group}</dt>
          <dd className="flex flex-wrap gap-2">
            {items.map((t, k) => {
              const logo = LOGOS[t]
              const hex = logo ? tone(logo.hex ?? `#${'brand' in logo ? logo.brand.hex : 'edebe6'}`) : '#edebe6'
              return (
                <span key={t} data-motion={logo?.motion ?? 'pop'} style={{ '--k': k, '--brand': hex } as CSSProperties} className="ab-chip tool group/tool">
                  {logo && (
                    <span className="tool-icon">
                      <Icon logo={logo} />
                    </span>
                  )}
                  <span className="relative">{t}</span>
                </span>
              )
            })}
          </dd>
        </div>
      ))}
    </dl>
  )
}
