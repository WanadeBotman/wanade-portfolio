import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PROJECTS } from "./data";

type System = {
  name: string;
  short: string;
  text: string;
  built: { label: string; href?: string }[];
  tools: string;
};

const live = (name: string) => PROJECTS.find((p) => p.name === name)?.live;
const pages = (repo: string) => `https://wanadebotman.github.io/${repo}/`;

/** Every line here comes from the CV or from the live projects. Each project appears once. */
const SYSTEMS: System[] = [
  {
    name: "Multi-portal platforms",
    short: "doctor portal",
    text: "One platform with separate patient, doctor and admin portals, wired to live Bearer-token APIs with real-time notifications and an AI symptom-triage checker.",
    built: [{ label: "Medi-Assist at Unitac Solutions" }],
    tools: "React · Next.js · TypeScript · Supabase · Anthropic API",
  },
  {
    name: "Booking and scheduling systems",
    short: "bookings",
    text: "Services, staff and time slots, with the server checking every booking so no slot is ever taken twice, and a PIN-protected page for the business to run its day.",
    built: [
      { label: "Ribbon & Root", href: live("Ribbon & Root") },
      { label: "The Lineup Lab", href: live("The Lineup Lab") },
    ],
    tools: "React · TypeScript · Netlify Functions · Netlify Blobs",
  },
  {
    name: "Budgeting and finance apps",
    short: "budget",
    text: "Money tools that turn spending, debit orders and savings goals into a clear answer, like how much is safe to spend today.",
    built: [
      { label: "Payday", href: live("Payday") },
      {
        label: "Finance Pulse",
        href: pages("Finance-Pulse-Money-Intelligence-Dashboard"),
      },
    ],
    tools: "React · TypeScript · Vite · Vitest · JavaScript",
  },
  {
    name: "Ordering and online stores",
    short: "checkout",
    text: "Menus and storefronts with a live cart, delivery options and checkout, including orders sent straight to WhatsApp.",
    built: [
      { label: "Shark Cafe", href: pages("Shark-Cafe") },
      { label: "Eataly Hub", href: pages("Eataly-Hub") },
      { label: "AURA Essentials", href: pages("E-commerce-website") },
    ],
    tools: "HTML · CSS · JavaScript",
  },
  {
    name: "Inventory and asset tracking",
    short: "assets",
    text: "Hardware tracked from purchase and assignment to warranty expiry and retirement, in one place for an IT team.",
    built: [{ label: "AssetFlow", href: pages("IT-Asset-Manager") }],
    tools: "HTML · CSS · JavaScript",
  },
  {
    name: "Rebuilds and migrations",
    short: "migration",
    text: "Moving a legacy static site onto a component-based app, with a cleaner structure and faster key landing pages.",
    built: [{ label: "Occreamed platform redesign" }],
    tools: "Node.js · component-based frontend",
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Suits drawn as paths, so no phone turns them into emoji */
const SUIT_PATHS = {
  spade: "M12 1.5C9.2 6 3 9.3 3 14.2a4.6 4.6 0 0 0 7.7 3.4L9.3 22.5h5.4l-1.4-4.9a4.6 4.6 0 0 0 7.7-3.4C21 9.3 14.8 6 12 1.5z",
  heart: "M12 21.5S2.5 15.6 2.5 9.1A5 5 0 0 1 12 6.4a5 5 0 0 1 9.5 2.7c0 6.5-9.5 12.4-9.5 12.4z",
  diamond: "M12 1.5 20.5 12 12 22.5 3.5 12z",
  club: "M12 2a4.6 4.6 0 0 0-4.1 6.7 4.6 4.6 0 1 0 2.8 7.4l-1.4 6.4h5.4l-1.4-6.4a4.6 4.6 0 1 0 2.8-7.4A4.6 4.6 0 0 0 12 2z",
} as const;
type SuitName = keyof typeof SUIT_PATHS;
const SUITS: SuitName[] = ["spade", "heart", "diamond", "club", "spade", "heart"];
const isRed = (i: number) => SUITS[i] === "heart" || SUITS[i] === "diamond";

const RANKS = ["A", "2", "3", "4", "5", "6"];
const SUIT_NAMES: Record<SuitName, string> = { spade: "spades", heart: "hearts", diamond: "diamonds", club: "clubs" };

/* The suit's centre in its 24-unit box, so the layers nest around it */
const SUIT_CENTRE: Record<SuitName, [number, number]> = { spade: [12, 12.5], heart: [12, 12.5], diamond: [12, 12], club: [12, 11.5] };

/** The court-card centre: the suit engraved in layers of foil, with a guilloche rosette inside it */
function Ornate({ i }: { i: number }) {
  const suit = SUITS[i];
  const d = SUIT_PATHS[suit];
  const [cx, cy] = SUIT_CENTRE[suit];
  const at = (k: number) => `translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`;
  const foil = `face-foil-${i}`;
  const clip = `face-clip-${i}`;
  const red = isRed(i);
  return (
    <svg viewBox="0 0 24 24" className="face-ornate" aria-hidden="true">
      <defs>
        <linearGradient id={foil} x1="0" y1="0" x2="1" y2="1">
          {red ? (
            <>
              <stop offset="0" stopColor="#7c1218" />
              <stop offset="0.35" stopColor="#e2454d" />
              <stop offset="0.55" stopColor="#a3202a" />
              <stop offset="0.8" stopColor="#f0676e" />
              <stop offset="1" stopColor="#7c1218" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#6f6a62" />
              <stop offset="0.35" stopColor="#f1ece2" />
              <stop offset="0.55" stopColor="#9b958b" />
              <stop offset="0.8" stopColor="#fbf7ee" />
              <stop offset="1" stopColor="#6f6a62" />
            </>
          )}
        </linearGradient>
        <clipPath id={clip}>
          <path d={d} transform={at(0.72)} />
        </clipPath>
      </defs>
      <path d={d} fill={`url(#${foil})`} />
      <path d={d} transform={at(0.9)} fill="#070707" />
      <path d={d} transform={at(0.84)} fill="none" stroke={`url(#${foil})`} strokeWidth="0.22" />
      <path d={d} transform={at(0.78)} fill="none" stroke={`url(#${foil})`} strokeWidth="0.08" />
      <g clipPath={`url(#${clip})`}>
        {Array.from({ length: 34 }, (_, k) => (
          <path key={`h${k}`} d={`M${-4 + k * 0.9} -2L${k * 0.9 + 8} 26`} stroke={`url(#${foil})`} strokeWidth="0.035" opacity="0.55" />
        ))}
      </g>
      {[0.7, 0.62, 0.55, 0.49, 0.44, 0.4].map((k, n) => (
        <path key={`c${k}`} d={d} transform={at(k)} fill={n === 0 ? "#070707" : "none"} fillOpacity={n === 0 ? 0.55 : 0} stroke={`url(#${foil})`} strokeWidth={(0.16 - n * 0.02) / k} />
      ))}
      <path d={d} transform={at(0.34)} fill="#070707" />
      <path d={d} transform={at(0.28)} fill={`url(#${foil})`} />
    </svg>
  );
}

function Suit({ i, className = "" }: { i: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={SUIT_PATHS[SUITS[i]]} fill="currentColor" />
    </svg>
  );
}

/* Guilloche: the engraved, interlocking curves of banknotes, worked out once */
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
function guilloche(cx: number, cy: number, rx: number, ry: number, R: number, r: number, d: number, rot = 0, steps = 1400) {
  const turns = r / gcd(R, r);
  const max = R - r + d;
  let path = "";
  for (let k = 0; k <= steps; k++) {
    const t = (k / steps) * Math.PI * 2 * turns + rot;
    const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
    const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
    path += `${k ? "L" : "M"}${(cx + (x / max) * rx).toFixed(1)} ${(cy + (y / max) * ry).toFixed(1)}`;
  }
  return path + "Z";
}
const FIELD = [guilloche(180, 250, 170, 236, 41, 18, 16, 0, 3200), guilloche(180, 250, 150, 210, 41, 18, 12, 0.08, 3200)];
const ROSETTE = [
  guilloche(180, 250, 74, 98, 14, 5, 4.2, 0, 1200),
  guilloche(180, 250, 64, 86, 14, 5, 3.4, 0.22, 1200),
  guilloche(180, 250, 46, 62, 9, 4, 3.6, 0, 900),
];

/** The printed back: a guilloche field in gold foil, a double frame, a rosette and the card's number */
function CardBack({ i }: { i: number }) {
  const foil = `foil-${i}`;
  const corners: [SuitName, number, number, number][] = [
    ["spade", 44, 46, 0],
    ["heart", 316, 46, 0],
    ["diamond", 44, 454, 180],
    ["club", 316, 454, 180],
  ];
  return (
    <svg viewBox="0 0 360 500" className="play-pattern" aria-hidden="true">
      <defs>
        <linearGradient id={foil} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7d5f30" />
          <stop offset="0.28" stopColor="#e8cf92" />
          <stop offset="0.5" stopColor="#9d7a40" />
          <stop offset="0.72" stopColor="#f2e1b2" />
          <stop offset="1" stopColor="#80622f" />
        </linearGradient>
        <clipPath id={`clip-${i}`}>
          <rect x="24" y="24" width="312" height="452" rx="11" />
        </clipPath>
      </defs>
      <g clipPath={`url(#clip-${i})`} className="pat-field">
        {FIELD.map((d, k) => (
          <path key={k} d={d} stroke={`url(#${foil})`} />
        ))}
      </g>
      <rect x="15" y="15" width="330" height="470" rx="17" className="pat-frame" stroke={`url(#${foil})`} />
      <rect x="24" y="24" width="312" height="452" rx="11" className="pat-frame pat-thin" stroke={`url(#${foil})`} />
      {corners.map(([suit, x, y, r]) => (
        <path key={suit} d={SUIT_PATHS[suit]} transform={`translate(${x} ${y}) rotate(${r}) translate(-8 -8) scale(0.66)`} fill={`url(#${foil})`} className="pat-corner" />
      ))}
      <ellipse cx="180" cy="250" rx="92" ry="120" className="pat-medal" stroke={`url(#${foil})`} />
      <g className="pat-rosette">
        {ROSETTE.map((d, k) => (
          <path key={k} d={d} stroke={`url(#${foil})`} />
        ))}
      </g>
      <circle cx="180" cy="250" r="30" className="pat-core" stroke={`url(#${foil})`} />
      <text x="180" y="261" textAnchor="middle" className="pat-num" fill={`url(#${foil})`}>
        {num(i)}
      </text>
    </svg>
  );
}

/** Tilts a card toward the pointer and moves the light across its foil */
const tilt = (e: React.PointerEvent<HTMLElement>) => {
  const card = e.currentTarget.closest<HTMLElement>(".play");
  if (!card || e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
  card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  card.style.setProperty("--tx", `${((x - 0.5) * 18).toFixed(2)}deg`);
  card.style.setProperty("--ty", `${((0.5 - y) * 14).toFixed(2)}deg`);
};
const untilt = (e: React.PointerEvent<HTMLElement>) => {
  const card = e.currentTarget.closest<HTMLElement>(".play");
  card?.style.setProperty("--tx", "0deg");
  card?.style.setProperty("--ty", "0deg");
};

/** A hand of six cards. Pick one and it flies to the middle and turns over; the rest leave the table. */
export function Systems() {
  const [open, setOpen] = useState<number | null>(null);
  const [peek, setPeek] = useState<number | null>(null);
  const [dealt, setDealt] = useState(false);
  const [settled, setSettled] = useState(false);
  const table = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const fronts = useRef<(HTMLButtonElement | null)[]>([]);
  const last = useRef(0);

  // The hand is dealt from one stack when it first comes into view
  useEffect(() => {
    const el = table.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return (setDealt(true), setSettled(true));
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setDealt(true);
          setTimeout(() => setSettled(true), 1600);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (open === null) {
      wasOpen.current = false;
      return;
    }
    // Focus moves into the panel only when a card is first opened, not when stepping between cards
    const first = !wasOpen.current;
    wasOpen.current = true;
    const t = setTimeout(() => first && closeBtn.current?.focus({ preventScroll: true }), 900);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const next = (open + (e.key === "ArrowRight" ? 1 : -1) + SYSTEMS.length) % SYSTEMS.length;
        last.current = next;
        setOpen(next);
      }
    };
    const onDown = (e: PointerEvent) => {
      const card = table.current?.querySelector(".play.is-open");
      const panel = table.current?.querySelector(".deck-info");
      const t = e.target as Node;
      if (card && !card.contains(t) && !panel?.contains(t)) setOpen(null);
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onDown);
    return () => {
      clearTimeout(t);
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const pick = (i: number) => {
    last.current = i;
    setOpen(i);
  };
  const close = () => {
    setOpen(null);
    setTimeout(
      () => fronts.current[last.current]?.focus({ preventScroll: true }),
      50,
    );
  };

  const n = SYSTEMS.length;
  const info = open ?? last.current;
  return (
    <div className="mt-20 sm:mt-32">
      <div
        data-reveal
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="text-[14px] font-[500] tracking-[0.01em] text-ink">
            Systems I build
          </p>
          <p className="mt-3 text-[14px] leading-[1.5] text-ink-3">
            Six systems, dealt face down. Pick a card to turn it over
          </p>
        </div>
        <p
          className={`font-mono text-[12px] text-ink-3 transition-opacity duration-500 ${open === null ? "opacity-100" : "opacity-0"}`}
          aria-hidden="true"
        >
          {n} cards
        </p>
      </div>

      <div data-reveal className="mt-10">
        <div ref={table} className={`deck ${open === null ? "" : "has-open"} ${peek !== null && open === null ? "is-peeking" : ""}`}>
          {SYSTEMS.map((s, i) => {
            const state =
              open === null ? (dealt ? "is-fanned" : "is-stacked") : open === i ? "is-open" : "is-gone";
            const off = i - (n - 1) / 2;
            return (
              <div
                key={s.name}
                className={`play ${state} ${isRed(i) ? "is-red" : ""}`}
                style={
                  {
                    "--off": off,
                    "--abs": Math.abs(off),
                    "--i": i,
                    "--col": (i % 2) - 0.5,
                    "--row": Math.floor(i / 2) - 1,
                    "--tilt": i % 2 ? 1 : -1,
                    // The deal runs left to right; later moves ripple out from the card last picked
                    "--wave": settled ? Math.abs(i - (open ?? last.current)) : i + 2,
                    "--push": open === null && peek !== null && peek !== i ? Math.sign(i - peek) : 0,
                  } as CSSProperties
                }
              >
                <div className="play-inner">
                  {/* Face down in the hand */}
                  <button
                    ref={(el) => {
                      fronts.current[i] = el;
                    }}
                    type="button"
                    className="play-face play-front"
                    onClick={() => pick(i)}
                    aria-expanded={open === i}
                    aria-label={`Card ${num(i)}: ${s.name}. Turn it over`}
                    onPointerEnter={() => setPeek(i)}
                    onPointerMove={tilt}
                    onPointerLeave={(e) => {
                      setPeek(null);
                      untilt(e);
                    }}
                    onFocus={() => setPeek(i)}
                    onBlur={() => setPeek(null)}
                    tabIndex={open === null ? 0 : -1}
                  >
                    <CardBack i={i} />
                  </button>

                  {/* The face, shown once the card turns over */}
                  <div className="play-face play-back" aria-hidden="true">
                    <span className="face-index">
                      <span>{RANKS[i]}</span>
                      <Suit i={i} className="face-pip" />
                    </span>
                    <Ornate i={i} />
                    <span className="face-index face-index-end">
                      <span>{RANKS[i]}</span>
                      <Suit i={i} className="face-pip" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* What the card stands for, laid beside it */}
          <div className={`deck-info ${open === null ? "" : "is-shown"} ${isRed(info) ? "is-red" : ""}`} inert={open === null} role="dialog" aria-label={SYSTEMS[info].name}>
            <div className="flex items-center justify-between gap-4">
              <p className="info-mark flex items-center gap-2.5 font-display text-[20px] leading-none">
                <Suit i={info} className="size-3.5" />
                {RANKS[info] === "A" ? "Ace" : RANKS[info]} of {SUIT_NAMES[SUITS[info]]}
              </p>
              <div className="flex items-center gap-1.5">
                <span className="mr-2 font-mono text-[12px] text-ink-3 tabular-nums">
                  {num(info)} / {num(n - 1)}
                </span>
                {[-1, 1].map((step) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => pick((info + step + n) % n)}
                    aria-label={step < 0 ? "Previous card" : "Next card"}
                    className="grid size-9 place-items-center rounded-full bg-paper-2 text-ink-2 ring-1 ring-white/[0.08] transition-[color,background-color,transform] duration-300 hover:bg-paper-3 hover:text-ink active:scale-95"
                  >
                    <svg aria-hidden="true" viewBox="0 0 12 12" className={`size-3 ${step < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4.5 2.5 8 6 4.5 9.5" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
            <h3 className="mt-8 font-display text-[36px] leading-[1] font-[420] tracking-[-0.03em] text-balance text-ink sm:text-[52px]">{SYSTEMS[info].name}</h3>
            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.65] text-ink-2 sm:text-[18px]">{SYSTEMS[info].text}</p>
            <div className="mt-9 grid gap-x-8 gap-y-7 rounded-[18px] bg-paper-2/70 p-5 ring-1 ring-white/[0.06] sm:grid-cols-2 sm:p-6">
              <div>
                <p className="font-mono text-[12px] text-ink-3">Built in</p>
                <ul className="mt-3 flex flex-col gap-2 text-[15px]">
                  {SYSTEMS[info].built.map((b) => (
                    <li key={b.label} className="flex items-center gap-2.5 text-ink">
                      <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${b.href ? "bg-ink" : "bg-ink-3"}`} />
                      {b.href ? (
                        <a href={b.href} target="_blank" rel="noreferrer" className="group/l inline-flex items-center gap-1.5">
                          <span className="link">{b.label}</span>
                          <svg aria-hidden="true" viewBox="0 0 12 12" className="size-2.5 text-ink-3 transition-transform duration-300 group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                            <path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" />
                          </svg>
                          <span className="sr-only">(live site, opens in a new tab)</span>
                        </a>
                      ) : (
                        <span>
                          {b.label}
                          <span className="ml-2 font-mono text-[12px] text-ink-3">private</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[12px] text-ink-3">Stack</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-ink-2">
                  {SYSTEMS[info].tools.split(" · ").map((tool) => (
                    <li key={tool}>
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <button ref={closeBtn} type="button" onClick={close} className="group/b mt-7 inline-flex items-center gap-2 text-[14px] text-ink-2 transition-colors hover:text-ink">
              <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 transition-transform duration-300 group-hover/b:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.5 6h-7M5.5 2.5 2 6l3.5 3.5" />
              </svg>
              <span className="link">Back to all cards</span>
            </button>
          </div>
        </div>
        <p
          className={`mt-2 flex h-6 items-center justify-center gap-2 text-center text-[14px] transition-opacity duration-300 ${open === null ? "opacity-100" : "opacity-0"}`}
          aria-hidden="true"
        >
          {peek === null ? (
            <span className="font-mono text-[12px] text-ink-3">
              <span className="hidden sm:inline">Hover a card to read it, click to turn it over</span>
              <span className="sm:hidden">Tap a card to turn it over</span>
            </span>
          ) : (
            <span key={peek} className="peek-swap flex items-center gap-2">
              <span className={`flex items-center gap-1.5 font-mono text-[12px] ${isRed(peek) ? "text-[#e0646b]" : "text-ink-2"}`}>
                {num(peek)}
                <Suit i={peek} className="size-3" />
              </span>
              <span className="text-ink">{SYSTEMS[peek].name}</span>
            </span>
          )}
        </p>
      </div>
    </div>
  );
}
