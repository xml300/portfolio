export type ProjectCategory = 'active-platform' | 'web-app' | 'open-source';

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  subdomain?: string;
  liveUrl: string;
  githubUrl?: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: 'Active on *.timiowoeye.com' | 'Live Deployment' | 'Open Source';
  year: string;
  role: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  featured: boolean;
}

export const ACTIVE_SUBDOMAIN_PROJECTS: Project[] = [
  {
    slug: 'careeros',
    name: 'CareerOS',
    tagline: 'AI Career Command Center',
    subdomain: 'careeros.timiowoeye.com',
    liveUrl: 'https://careeros.timiowoeye.com',
    category: 'active-platform',
    categoryLabel: 'AI & Career Platform',
    status: 'Active on *.timiowoeye.com',
    year: '2026',
    role: 'Creator & Full-Stack Engineer',
    summary:
      'An AI-powered career management operating system built for job search optimization, achievement journaling, and automated career growth tracking.',
    overview:
      'CareerOS unifies the fragmented job search and career progression workflow into one focused command center. It helps engineers and professionals capture daily wins, tailor applications intelligently, and track pipeline momentum over time without juggling spreadsheets.',
    highlights: [
      'AI-assisted resume and application optimization tailored to target roles',
      'Structured achievement journal to turn daily work into measurable career artifacts',
      'End-to-end pipeline tracking for applications, interviews, and follow-ups',
      'Deployed in production with custom subdomain routing at careeros.timiowoeye.com',
    ],
    stack: ['TypeScript', 'React', 'AI Workflows', 'Node.js', 'PostgreSQL'],
    featured: true,
  },
  {
    slug: 'wealthos',
    name: 'WealthOS',
    tagline: 'Single-Person Personal Finance & Cash Flow Platform',
    subdomain: 'wealthos.timiowoeye.com',
    liveUrl: 'https://wealthos.timiowoeye.com',
    category: 'active-platform',
    categoryLabel: 'Personal Finance',
    status: 'Active on *.timiowoeye.com',
    year: '2026',
    role: 'Creator & Full-Stack Engineer',
    summary:
      'A personal financial and wealth tracking platform designed for clear cash-flow visibility, net-worth monitoring, and intentional money management.',
    overview:
      'WealthOS strips away bloated banking dashboards in favor of a fast, single-person financial operating system. It models cash inflows, recurring commitments, savings targets, and asset positions so every financial decision is grounded in real numbers.',
    highlights: [
      'Real-time cash flow modeling across income, expenses, and recurring obligations',
      'Net-worth and asset allocation tracking tailored for individual clarity',
      'Clean, distraction-free ledger workflows built for daily financial check-ins',
      'Live production environment hosted at wealthos.timiowoeye.com',
    ],
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'REST API', 'SQL'],
    featured: true,
  },
  {
    slug: 'class-resources',
    name: 'Class Resources',
    tagline: 'Daily Materials & Learning Hub',
    subdomain: 'class.timiowoeye.com',
    liveUrl: 'https://class.timiowoeye.com',
    githubUrl: 'https://github.com/xml300/class-resources-monorepo',
    category: 'active-platform',
    categoryLabel: 'Education Platform',
    status: 'Active on *.timiowoeye.com',
    year: '2026',
    role: 'Creator & Full-Stack Engineer',
    summary:
      'A Turborepo monorepo powering daily class resource materials with a Vite, React, and React Router frontend backed by Express, Drizzle ORM, and PostgreSQL.',
    overview:
      'Class Resources gives instructors and students a reliable home for daily slides, code exercises, readings, and structured course materials. Engineered as a typed monorepo, it keeps API contracts, database schemas, and UI views in lockstep.',
    highlights: [
      'Turborepo monorepo architecture sharing TypeScript contracts across apps',
      'Fast SPA navigation built with Vite, React, and React Router',
      'Type-safe Express API powered by Drizzle ORM and PostgreSQL',
      'Open-source repository paired with a live portal at class.timiowoeye.com',
    ],
    stack: ['TypeScript', 'Turborepo', 'Vite', 'React Router', 'Express', 'Drizzle', 'PostgreSQL'],
    featured: true,
  },
  {
    slug: 'fundpool',
    name: 'Fund Pool',
    tagline: 'Manage Pooled Investments Transparently',
    subdomain: 'fundpool.timiowoeye.com',
    liveUrl: 'https://fundpool.timiowoeye.com',
    category: 'active-platform',
    categoryLabel: 'FinTech & Group Investing',
    status: 'Active on *.timiowoeye.com',
    year: '2026',
    role: 'Creator & Full-Stack Engineer',
    summary:
      'A collaborative investment management platform to create, contribute to, and monitor pooled funds with transparent reporting and straightforward tools.',
    overview:
      'Fund Pool simplifies group investing and cooperative fund administration. Members can track contributions, view transparent pool balances, and follow performance updates without relying on error-prone manual chat threads or disconnected sheets.',
    highlights: [
      'Create and administer structured investment pools with clear member records',
      'Contribution tracking and transparent reporting for every participant',
      'Responsive, mobile-friendly experience for quick balance and activity checks',
      'Production deployment running at fundpool.timiowoeye.com',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    featured: true,
  },
];

export const SELECTED_PUBLIC_PROJECTS: Project[] = [
  {
    slug: 'azure-cloud-xianxia-rpg',
    name: 'Azure Cloud Xianxia RPG',
    tagline: 'Cel-Shaded 3D Open Sandbox Action-Adventure',
    liveUrl: 'https://azure-cloud-xianxia-rpg.vercel.app',
    githubUrl: 'https://github.com/xml300/azure-cloud-xianxia-rpg',
    category: 'web-app',
    categoryLabel: '3D Web / Creative Coding',
    status: 'Live Deployment',
    year: '2026',
    role: 'Creator & Graphics Engineer',
    summary:
      'A browser-native cel-shaded 3D Xianxia action-adventure open sandbox RPG engineered with TypeScript, Three.js, and Vite.',
    overview:
      'Built to push interactive 3D rendering in the browser, Azure Cloud Xianxia RPG combines stylized cel-shading, real-time character movement, and open-world exploration directly on the web with zero installs.',
    highlights: [
      'Custom cel-shaded 3D visuals rendered with Three.js and TypeScript',
      'Interactive sandbox exploration and real-time action mechanics',
      'Optimized Vite asset pipeline deployed on Vercel',
    ],
    stack: ['TypeScript', 'Three.js', 'WebGL', 'Vite'],
    featured: false,
  },
  {
    slug: 'monotask',
    name: 'MonoTask',
    tagline: 'Minimalist Monochrome Task Management Suite',
    liveUrl: 'https://monotask-frontend.vercel.app',
    githubUrl: 'https://github.com/xml300/monotask-frontend',
    category: 'open-source',
    categoryLabel: 'Full-Stack App',
    status: 'Open Source',
    year: '2026',
    role: 'Full-Stack Engineer',
    summary:
      'A minimalist monochrome React, TypeScript, and Tailwind CSS task frontend paired with a dedicated TypeScript Express REST API.',
    overview:
      'MonoTask focuses on calm, high-contrast task execution. The frontend and backend are cleanly decoupled into dedicated repositories and deployments so the API can serve web or mobile clients independently.',
    highlights: [
      'Monochrome interface engineered for speed and low visual noise',
      'Decoupled Express REST API deployed at monotask-backend.vercel.app',
      'Full TypeScript coverage across frontend and backend repositories',
    ],
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Express', 'REST API'],
    featured: false,
  },
  {
    slug: 'student-dashboard',
    name: 'Student Dashboard',
    tagline: 'Academic Progress & Course Overview Interface',
    liveUrl: 'https://student-dashboard-omega-orpin.vercel.app',
    githubUrl: 'https://github.com/xml300/student-dashboard',
    category: 'web-app',
    categoryLabel: 'EdTech Interface',
    status: 'Live Deployment',
    year: '2026',
    role: 'Frontend Engineer',
    summary:
      'A responsive student portal built with Vite, React, and TypeScript to surface coursework, schedules, and academic progress at a glance.',
    overview:
      'Designed for clarity across desktop and mobile viewports, Student Dashboard organizes student schedules, assignments, and performance metrics into an approachable interface.',
    highlights: [
      'Clean responsive layout built with React, TypeScript, and Vite',
      'Fast client-side state updates and intuitive course navigation',
      'Deployed live on Vercel with continuous GitHub integration',
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS'],
    featured: false,
  },
  {
    slug: 'art-auction',
    name: 'Art Auction',
    tagline: 'Curated Digital Art Bidding Platform',
    liveUrl: 'https://art-auction-pi.vercel.app',
    githubUrl: 'https://github.com/xml300/art-auction',
    category: 'web-app',
    categoryLabel: 'Web Commerce',
    status: 'Live Deployment',
    year: '2026',
    role: 'Full-Stack Engineer',
    summary:
      'An editorial online auction experience for showcasing artworks, browsing lots, and placing bids in a gallery-inspired web interface.',
    overview:
      'Art Auction pairs gallery-style visual restraint with structured bidding flows, letting collectors inspect pieces and participate in live lots without clutter.',
    highlights: [
      'Gallery-first layout highlighting artwork details and bidding history',
      'Built with TypeScript and Next.js for fast page loads',
      'Publicly available source code and live Vercel deployment',
    ],
    stack: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS'],
    featured: false,
  },
];

export const ALL_PROJECTS: Project[] = [
  ...ACTIVE_SUBDOMAIN_PROJECTS,
  ...SELECTED_PUBLIC_PROJECTS,
];

export function getProjectBySlug(slug: string): Project | undefined {
  return ALL_PROJECTS.find((p) => p.slug === slug);
}
