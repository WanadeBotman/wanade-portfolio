export const GITHUB = 'https://github.com/WanadeBotman'
export const EMAIL = 'botmanwanade11@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/wanadebotman'

export type Project = {
  name: string
  kind: string
  line: string
  text: string
  stack: string[]
  live: string
  code: string
  img: string
  phone: string
  alt: string
  /** The plate colour behind the screenshots, taken from the project's own look */
  tone: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Payday',
    kind: 'Budgeting app',
    line: 'A budget that runs from payday to payday',
    text: "It works out what's safe to spend today, every day until you're paid again. Type spending the way you'd say it, like “petrol 800 yesterday”, and it finds the amount, the date and the category.",
    stack: ['React', 'TypeScript', 'Vite', 'Vitest'],
    live: 'https://payday-za.netlify.app',
    code: `${GITHUB}/payday`,
    img: '/img/payday.webp',
    phone: '/img/payday-phone.webp',
    tone: '#25355c',
    alt: 'The Payday landing page in dark mode, with a till slip showing R416 safe to spend today',
  },
  {
    name: 'Ribbon & Root',
    kind: 'Salon booking',
    line: 'A hair salon site with a real booking system behind it',
    text: "Clients see every price and how long they'll sit, then book a stylist and a time that fits the whole appointment. Bookings are stored on the server, and the salon has its own PIN-protected page.",
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Netlify Functions'],
    live: 'https://ribbon-root.netlify.app',
    code: `${GITHUB}/ribbon-root`,
    img: '/img/ribbon.webp',
    phone: '/img/ribbon-phone.webp',
    tone: '#f2d5dd',
    alt: 'The Ribbon & Root home page, a pink salon site with a hero photo of braids',
  },
  {
    name: 'The Lineup Lab',
    kind: 'Barbershop booking',
    line: 'A barbershop you can book in four steps',
    text: "Clients pick a cut, a barber and a free slot. Barbers see the day's book on a PIN-protected page, and the server makes sure no two clients get the same chair.",
    stack: ['React', 'TypeScript', 'Netlify Functions', 'Netlify Blobs'],
    live: 'https://the-lineup-lab.netlify.app',
    code: `${GITHUB}/lineup-lab`,
    img: '/img/lineup.webp',
    phone: '/img/lineup-phone.webp',
    tone: '#a3291b',
    alt: 'The Lineup Lab home page, a dark barbershop site with large condensed type',
  },
  {
    name: 'PowerWindow',
    kind: 'Load-shedding planner',
    line: 'Know whether your backup lasts through load-shedding',
    text: 'Pick your area in Johannesburg, tell it about your battery, and see whether your backup lasts through every outage this week.',
    stack: ['React', 'TypeScript', 'Supabase', 'Vitest'],
    live: 'https://powerwindow.netlify.app',
    code: `${GITHUB}/powerwindow`,
    img: '/img/powerwindow.webp',
    phone: '/img/powerwindow-phone.webp',
    tone: '#ffd21f',
    alt: 'PowerWindow on desktop, showing the outage schedule for an area and the battery forecast',
  },
]

/** Screenshots of the live GitHub Pages sites */
export const EARLIER: { name: string; kind: string; text: string; repo: string; img: string; tone: string; dot?: string }[] = [
  { name: 'Shark Cafe', kind: 'Ordering site', text: 'Burgers, braai and cold drinks, with a live total and WhatsApp checkout', repo: 'Shark-Cafe', img: '/img/early/shark-cafe.webp', tone: '#e0ad4f' },
  { name: 'Eataly Hub', kind: 'Restaurant site', text: 'An Italian menu in eight chapters, with ordering and table bookings', repo: 'Eataly-Hub', img: '/img/early/eataly.webp', tone: '#8f3a26' },
  { name: 'AURA Essentials', kind: 'Online shop', text: 'A storefront for everyday essentials, with filters, sorting and a saved bag', repo: 'E-commerce-website', img: '/img/early/aura.webp', tone: '#a7b09f' },
  { name: 'PathFinder AI', kind: 'Career planner', text: 'Step-by-step roadmaps for four engineering fields, with XP and ranks', repo: 'PathFinder-AI-The-Career-Architect-For-Next-Gen-Enigeers', img: '/img/early/pathfinder.webp', tone: '#57534a' },
  { name: 'AssetFlow', kind: 'Asset tracker', text: 'Tracks office devices, who has each one and when every warranty runs out', repo: 'IT-Asset-Manager', img: '/img/early/assetflow.webp', tone: '#2b59c3' },
  { name: 'Finance Pulse', kind: 'Budget dashboard', text: 'Spending, budgets and savings goals in rands, month by month', repo: 'Finance-Pulse-Money-Intelligence-Dashboard', img: '/img/early/finance-pulse.webp', tone: '#1d2c4c', dot: '#7f9ce0' },
]

export type Role = { when: string; title: string; place: string; points: string[] }

/** From the CV. Dates as written there. */
export const EXPERIENCE: Role[] = [
  {
    when: 'Mar 2026 to now',
    title: 'Junior Full-Stack Developer',
    place: 'Unitac Solutions, Midrand',
    points: [
      'Features across the full stack of a production healthcare platform with three portals: React and TypeScript UI, backend CRUD, database work and frontend-to-backend integration',
      'Two parallel codebases of the same platform, a Vite and React app and a Next.js rebuild, kept consistent in behaviour and design',
      'Fixed production-blocking bugs: a silent module-loading failure from an unresolved Vite asset import, a duplicated auth provider, async timestamp errors and build pipeline failures',
    ],
  },
  {
    when: 'Jan to Feb 2026',
    title: 'Software Development Learner',
    place: 'Unitac Solutions, learnership',
    points: ['Joined through a learnership and was hired as a Junior Full-Stack Developer in March 2026'],
  },
]

export const WORK_PROJECTS: Role[] = [
  {
    when: 'At Unitac',
    title: 'Medi-Assist',
    place: 'Multi-portal healthcare platform',
    points: [
      'An AI symptom-triage checker on the Anthropic API that routes patients by urgency',
      'The frontend for the patient, doctor and admin portals, including a doctor portal with appointments, patients, telehealth, prescriptions, analytics and messaging',
      'Live Bearer-token-authenticated endpoints in place of mock data, and real-time notifications with Supabase Realtime',
    ],
  },
  {
    when: 'At Unitac',
    title: 'Occreamed platform redesign',
    place: 'Frontend',
    points: ['Helped migrate a legacy static HTML site into a component-based web app on Node.js, with faster loads on key landing pages'],
  },
]

export const EDUCATION: { when: string; title: string; place: string }[] = [
  { when: '2023 to 2025', title: 'Diploma in Information Technology', place: 'Damelin College · NQF Level 6' },
  { when: '2025', title: 'Front-End Development Program', place: 'Coddy.tech' },
]

export const STACK: [string, string[]][] = [
  ['Frontend', ['React', 'Next.js', 'Vite', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion']],
  ['Backend and data', ['Node.js', 'Express', 'REST APIs', 'Bearer-token auth', 'Supabase', 'PostgreSQL', 'MySQL', 'Netlify Functions']],
  ['AI', ['Anthropic API', 'Multi-turn conversations', 'Structured decision output']],
  ['Tools and workflow', ['Git', 'GitHub', 'Vercel', 'Netlify', 'Postman', 'Vitest', 'Figma', 'Agile and Scrum', 'Code review']],
]
