// Project cards shown on the page. Edit this list to add, remove or reorder projects.
// `links` are shown as buttons on the card; a link with an empty `href` is hidden.
export interface ProjectLink {
   label: string;
   href: string;
}

export interface Project {
   name: string;
   tagline: string;
   description: string;
   stack: string[];
   links: ProjectLink[];
}

export const projects: Project[] = [
   {
      name: 'Innflow',
      tagline: 'Multi-tenant hotel management SaaS',
      description:
         'Hotel operations platform covering reservations, front office, housekeeping, restaurant, banquet, inventory, accounting, marketing and reports, built as one full-stack Next.js app.',
      stack: [
         'Next.js 16',
         'React 19',
         'TypeScript',
         'tRPC',
         'Better Auth',
         'PostgreSQL (PGlite)',
         'Drizzle ORM',
         'Zod',
         'TanStack Query',
         'TanStack Table',
         'Zustand',
         'React Hook Form',
         'Tailwind CSS',
         'Base UI',
         'shadcn/ui',
         'Lexical',
         'Recharts',
         'Nodemailer',
         'React PDF',
         'ExcelJS',
         'Bun',
         'Vitest',
         'Docker',
         'Vercel',
      ],
      links: [{ label: 'Live Demo', href: 'https://innflow-roan.vercel.app' }],
   },
   {
      name: 'Log Monitor',
      tagline: 'Live fibre network monitoring console',
      description:
         'Monitors OLTs, PON ports and ~10,000 customer ONUs with alarms raised as readings change. Live updates stream over tRPC Server-Sent Events instead of polling, and large history is paginated, bucketed and pruned in the database.',
      stack: [
         'Next.js 16',
         'React 19',
         'TypeScript',
         'tRPC (SSE)',
         'Better Auth',
         'Drizzle ORM',
         'Neon Postgres',
         'PGlite',
         'TanStack Query',
         'TanStack Charts',
         'shadcn/ui',
         'Base UI',
         'Tailwind CSS',
         'ExcelJS',
         'Bun',
         'Vercel',
      ],
      links: [
         { label: 'GitHub', href: 'https://github.com/tanvirpiash/log-monitor' },
         { label: 'Live Demo', href: 'https://log-monitor.vercel.app' },
      ],
   },
   {
      name: 'IPTSP Console',
      tagline: 'Telephony recharge and regulator reports',
      description:
         'Operations console for an IP telephony provider: staff queue subscriber recharges with the VAT split worked out, approvers approve or reject each number and the ledger balance updates, and finance gets the BTRC call reports (domestic, OTT, IGW) with totals and Excel exports. Five roles, enforced on the server.',
      stack: [
         'Next.js 16',
         'React 19',
         'TypeScript',
         'tRPC',
         'Better Auth',
         'Drizzle ORM',
         'Neon Postgres',
         'PGlite',
         'TanStack Query',
         'TanStack Table',
         'React Hook Form',
         'Zod',
         'shadcn/ui',
         'Base UI',
         'Tailwind CSS',
         'ExcelJS',
         'Bun',
         'Vercel',
      ],
      links: [
         { label: 'GitHub', href: 'https://github.com/tanvirpiash/iptsp' },
         { label: 'Live Demo', href: 'https://iptsp-psi.vercel.app' },
      ],
   },
   {
      name: 'HRIS',
      tagline: 'People-first HR information system',
      description:
         'Employees keep their own profiles up to date (family, addresses, qualifications, employment history, training, nominees and documents) while HR gets a company directory, headcount overview and Excel export. Every section is generated from one field definition: validation, forms and tables.',
      stack: [
         'Next.js 16',
         'React 19',
         'TypeScript',
         'tRPC',
         'Better Auth',
         'Drizzle ORM',
         'Neon Postgres',
         'Vercel Blob',
         'Zod',
         'React Hook Form',
         'TanStack Query',
         'TanStack Charts',
         'shadcn/ui',
         'Base UI',
         'Tailwind CSS',
         'Bun',
      ],
      links: [
         { label: 'GitHub', href: 'https://github.com/tanvirpiash/hris' },
         { label: 'Live Demo', href: 'https://hris-mu-ten.vercel.app' },
      ],
   },
   {
      name: 'Scoutly',
      tagline: 'Lead-referral admin panel',
      description:
         'Admin panel for a real-estate referral program: field agents refer leads, admins verify them and pay referral fees, bonuses and cash payouts, with Excel import and export.',
      stack: ['Next.js 16', 'tRPC', 'Drizzle ORM', 'Neon Postgres', 'Better Auth', 'Vercel Blob', 'Web Push', 'TanStack Query', 'Valibot'],
      links: [
         { label: 'GitHub', href: 'https://github.com/tanvirpiash/scoutly' },
         { label: 'Live Demo', href: 'https://scoutly-two-iota.vercel.app' },
      ],
   },
   {
      name: 'Ticketing System',
      tagline: 'Complaint & incident management',
      description:
         'Log customer complaints and incidents, route them to teams, assign tasks, keep notes and attachments, and track resolution on a dashboard.',
      stack: ['Next.js 16', 'React 19', 'tRPC', 'Drizzle ORM', 'Neon Postgres', 'Better Auth', 'TanStack Table', 'Zod', 'Bun'],
      links: [
         { label: 'GitHub', href: 'https://github.com/tanvirpiash/ticketing-system' },
         { label: 'Live Demo', href: 'https://ticketing-system-nine.vercel.app' },
      ],
   },
   {
      name: 'Agent Browser',
      tagline: 'Any AI agent, your real browser',
      description:
         'Lets any AI agent CLI (OpenCode, Codex, Gemini CLI, aider and others) drive your own browser with any model, including free and local ones. A Chrome extension and a small local hub expose the same tools as Claude in Chrome, as a shell command or an MCP server, with the same safety features: its own tab group, per-site approval, a Stop button and hidden password fields.',
      stack: ['JavaScript', 'Chrome Extensions (MV3)', 'MCP', 'WebSocket', 'Bun'],
      links: [{ label: 'GitHub', href: 'https://github.com/tanvirpiash/agent-browser' }],
   },
   {
      name: 'Fern Wallet',
      tagline: 'Personal finance app for Android',
      description:
         'Track accounts, transactions, budgets and loans, with reports, multi-currency exchange rates, CSV import, Google Drive backup and a biometric lock.',
      stack: ['React Native', 'Expo', 'Expo Router', 'SQLite', 'TanStack Query', 'Zustand', 'TypeScript', 'Vitest'],
      links: [{ label: 'GitHub', href: 'https://github.com/tanvirpiash/fern-wallet' }],
   },
   {
      name: 'Wearables Companion App',
      tagline: 'Smartwatch & earbuds companion for Android',
      description:
         'Control a smartwatch and wireless earbuds over Bluetooth: health data, notification forwarding to the watch and a custom watch-face builder.',
      stack: ['React Native', 'Expo', 'Bluetooth (BLE)', 'Kotlin', 'SQLite', 'TanStack Query', 'Zustand'],
      links: [{ label: 'GitHub', href: 'https://github.com/tanvirpiash/rea-qcy-app' }],
   },
   {
      name: 'Portfolio Game',
      tagline: 'Interactive room-game portfolio',
      description:
         'A pixel-art room you walk around by tapping or clicking. Each object opens a dialogue box with my experience, projects, skills, awards and contact details.',
      stack: ['JavaScript', 'Kaboom.js', 'Vite', 'Tailwind CSS', 'Marked'],
      links: [
         { label: 'GitHub', href: 'https://github.com/tanvirpiash/portfolio-game' },
         { label: 'Play', href: 'https://portfolio-game-lovat.vercel.app' },
      ],
   },
];
