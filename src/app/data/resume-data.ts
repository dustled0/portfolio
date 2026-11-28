export interface NavItem {
  id: string;
  label: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface WorkItem {
  index: string;
  title: string;
  kicker: string;
  period: string;
  featured?: boolean;
  summary: string;
  points: string[];
  metrics: Metric[];
  stack: string[];
  links?: { label: string; href: string }[];
}

export interface Job {
  period: string;
  role: string;
  org: string;
  context: string;
  location: string;
  current?: boolean;
  bullets: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  note: string;
  items: string[];
}

export interface Principle {
  title: string;
  body: string;
}

export interface Education {
  degree: string;
  school: string;
  location: string;
  years: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    shortName: string;
    title: string;
    tagline: string;
    phone: string;
    phoneHref: string;
    email: string;
    location: string;
    timezone: string;
    yearsExperience: number;
    availability: string;
    resumePath: string;
    socialLinks: { github: string; linkedin: string };
  };
  nav: NavItem[];
  profile: string;
  heroMetrics: Metric[];
  heroCard: { label: string; value: string }[];
  work: WorkItem[];
  experience: Job[];
  skills: SkillGroup[];
  coreStack: string[];
  principles: Principle[];
  education: Education;
}

export const RESUME_DATA: ResumeData = {
  personalInfo: {
    name: 'Dustine Lee A. Dequito',
    shortName: 'Dustine Dequito',
    title: 'Senior Frontend Engineer · UI Tech Lead · Full-Stack TypeScript',
    tagline:
      'I build the frontend layer for products where being wrong is expensive — securities exchanges, fintech workflows, ticketing, and operations software that has to keep working with no signal.',
    phone: '+63 919 067 6411',
    phoneHref: 'tel:+639190676411',
    email: 'dustled0@gmail.com',
    location: 'Cebu, Philippines',
    timezone: 'GMT+8',
    yearsExperience: 14,
    availability: 'Open to remote & hybrid roles',
    resumePath: 'assets/dustine-lee-dequito-resume.pdf',
    socialLinks: {
      github: 'https://github.com/dustled0',
      linkedin: 'https://www.linkedin.com/in/dustine-lee-dequito/',
    },
  },

  nav: [
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ],

  profile: `Senior Frontend Engineer and UI Tech Lead with 14+ years shipping production web and mobile products for clients in fintech, capital markets, enterprise software, live events and retail operations. Deep in React, Next.js, Angular and TypeScript, with end-to-end ownership from reusable UI architecture and design-system patterns through PostgreSQL back ends, CI/CD and automated testing. Led a UI team of 4 on a US fintech product, cut manual QA effort by 40% through test automation, and trained 5 engineers on DAML smart contracts.`,

  heroMetrics: [
    { value: '14+', label: 'years shipping production software' },
    { value: '4', label: 'engineers led on a US fintech product' },
    { value: '40%', label: 'manual QA effort removed' },
    { value: '1,100+', label: 'automated tests in current suite' },
  ],

  heroCard: [
    { label: 'Base', value: 'Cebu, Philippines' },
    { label: 'Timezone', value: 'GMT+8' },
    { label: 'Now', value: 'Freelance · TypeScript' },
    { label: 'Focus', value: 'React · Angular · TypeScript' },
    { label: 'Status', value: 'Open to remote & hybrid' },
  ],

  work: [
    {
      index: '01',
      title: 'Offline-first operations suite for a fuel & water distributor',
      kicker: 'Freelance · Product engineering',
      period: 'Aug 2026 — Present',
      featured: true,
      summary:
        'Three connected apps that replace paper logbooks and spreadsheets for a refilling station serving hundreds of customers and up to 50 delivery stops a day — so the owner closes each month with balances, container counts and payroll inputs straight out of the system.',
      points: [
        'Architected an offline-first Expo / React Native rider app with local SQLite, an outbox sync queue, UUIDv7 IDs and idempotent server writes — riders capture deliveries, collections, camera and GPS proof of delivery with no signal.',
        'Designed the PostgreSQL / Supabase back end across 50 SQL migrations: trigger-enforced append-only ledgers, row-level security, security-definer RPCs and void-only corrections, so every customer balance stays auditable.',
        'Built a phone-first React + Vite + Tailwind PWA for the LPG and honesty stores with role-based owner/staff flows, daily cash reconciliation and one-click monthly Excel reporting.',
        'Shipped a zero-build HTML/JS POS PWA first as the lowest-risk release, then evolved its workflows into the typed React stack — backed by 1,100+ Vitest tests that run the real migrations through PGlite.',
      ],
      metrics: [
        { value: '3', label: 'apps, one data model' },
        { value: '50', label: 'SQL migrations' },
        { value: '1,100+', label: 'automated tests' },
      ],
      stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vite', 'Tailwind'],
    },
    {
      index: '02',
      title: 'Ticketing and public site for a regional music competition',
      kicker: 'Freelance · Senior frontend',
      period: 'Apr 2026 — Jul 2026',
      featured: true,
      summary:
        'The public face and the full ticketing journey for UNFILTERED — 19 routes and 87 reusable components delivered in four months on Next.js 16, React 19, TypeScript and Tailwind CSS v4.',
      points: [
        'Engineered the end-to-end ticketing flow: interactive seat map, timed seat-hold locks, cart, checkout, VAT breakdown, payment-partner hand-off and confirmation ticket — all driven by one shared state provider.',
        'Built the “Hear Them” audio experience with wavesurfer.js waveform players, a radio-style mini player and a coordinator that keeps a single track playing across pages.',
        'Created a reusable motion layer (scroll reveal, parallax, count-up, scroll progress) and shared section primitives that keep all 19 routes visually consistent.',
        'Turned a locked wireframe brief into written specs before coding, then covered the UI with 120+ Vitest and React Testing Library test files.',
      ],
      metrics: [
        { value: '19', label: 'routes shipped' },
        { value: '87', label: 'reusable components' },
        { value: '120+', label: 'test files' },
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind v4', 'wavesurfer.js', 'Vitest'],
    },
    {
      index: '03',
      title: 'UI platform for a US fintech product',
      kicker: 'Accenture · UI team lead',
      period: 'Mar 2023 — Jan 2026',
      featured: true,
      summary:
        'Led a UI team of 4 on a US fintech product, owning the component architecture that every critical money-moving workflow is built from.',
      points: [
        'Led and coached 4 developers on Angular, RxJS, HTML and SCSS, running standards-based code reviews with GitHub Copilot-assisted checks.',
        'Architected a library of reusable, design-aligned Angular components that enforced UI consistency and design-to-code fidelity across critical journeys.',
        'Delivered full-stack features end to end, pairing UI work with API integration and AWS serverless CI/CD (Lambda, CloudFormation, CodeBuild, CodeCommit).',
        'Defined the Jest strategy for shared UI and made unit tests part of the team definition of done, so regression prevention became a habit rather than a release-week scramble.',
      ],
      metrics: [
        { value: '4', label: 'engineers led' },
        { value: '3 yrs', label: 'on one product' },
        { value: 'AWS', label: 'serverless CI/CD' },
      ],
      stack: ['Angular', 'TypeScript', 'RxJS', 'SCSS', 'Jest', 'AWS Lambda'],
    },
    {
      index: '04',
      title: 'Offline-first ledger — open-source demo',
      kicker: 'Open source · Local-first architecture',
      period: 'Ongoing',
      summary:
        'A local-first customer ledger that keeps working with no signal: changes save on the device, queue in an outbox, and sync in order when the network returns.',
      points: [
        'Made retries safe with client-generated UUIDv7 IDs as idempotency keys, so a lost server reply never creates a double entry.',
        'Balances use an append-only ledger with void entries and integer centavos — no floating-point drift, no destructive edits.',
        '32 Vitest + React Testing Library tests and a GitHub Actions pipeline that type-checks, tests, builds and deploys. The suite caught and fixed a bug that dropped entries added mid-sync.',
      ],
      metrics: [
        { value: '32', label: 'tests, CI-gated' },
        { value: '0', label: 'double entries on retry' },
      ],
      stack: ['React 19', 'TypeScript', 'Vite', 'Vitest', 'GitHub Actions'],
      links: [
        { label: 'Live demo', href: 'https://dustled0.github.io/offline-first-ledger/' },
        { label: 'Source', href: 'https://github.com/dustled0/offline-first-ledger' },
      ],
    },
  ],

  experience: [
    {
      period: 'Aug 2026 — Present',
      role: 'Freelance Full-Stack Engineer (TypeScript)',
      org: 'Blue Vapor',
      context: 'Water & LPG refilling operations',
      location: 'Cebu, Philippines',
      current: true,
      bullets: [
        'Own end-to-end delivery of a three-app operations suite replacing paper logbooks and spreadsheets for a station with up to 50 delivery stops a day.',
        'Offline-first Expo / React Native rider app with local SQLite, an outbox sync queue, UUIDv7 IDs and idempotent server writes.',
        'PostgreSQL / Supabase back end across 50 migrations: append-only ledgers, row-level security and security-definer RPCs.',
        'React + Vite + Tailwind PWA with owner/staff roles, cash reconciliation and monthly Excel reporting; 1,100+ automated tests plus deploy and restore runbooks.',
      ],
      stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vite', 'Tailwind'],
    },
    {
      period: 'Apr 2026 — Jul 2026',
      role: 'Freelance Senior Frontend Engineer',
      org: 'YUME-UNFILTERED Music Competition',
      context: 'Live events & ticketing',
      location: 'Remote',
      bullets: [
        'Led the frontend build of the public competition site: 19 routes and 87 reusable components in 4 months on Next.js 16, React 19, TypeScript and Tailwind v4.',
        'Owned the ticketing journey — seat map, timed holds, cart, checkout, VAT, payment hand-off and confirmation — on one shared state provider.',
        'Built the audio experience (wavesurfer.js waveforms, persistent mini player) and a reusable motion layer used across every route.',
        'Wrote specs from a locked wireframe brief before coding, and covered the UI with 120+ test files.',
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind v4', 'Vitest'],
    },
    {
      period: 'Mar 2023 — Jan 2026',
      role: 'Full Stack Developer & UI Team Lead',
      org: 'US-based financial technology company',
      context: 'Via Accenture · Fintech',
      location: 'Cebu, Philippines',
      bullets: [
        'Led a UI team of 4 developers, coaching on Angular, RxJS, HTML and SCSS and running standards-based code reviews.',
        'Architected reusable, design-aligned Angular components for production financial workflows, enforcing design-to-code fidelity.',
        'Delivered full-stack features end to end with API integration and AWS serverless CI/CD (Lambda, CloudFormation, CodeBuild, CodeCommit).',
        'Defined the Jest strategy for shared UI and made unit tests part of the definition of done.',
        'Introduced Gen AI and prompt-engineering practices for implementation, defect analysis, test writing and reviews.',
      ],
      stack: ['Angular', 'TypeScript', 'RxJS', 'SCSS', 'Jest', 'AWS'],
    },
    {
      period: 'Jul 2020 — Feb 2023',
      role: 'Frontend Developer & DAML Developer',
      org: 'Global financial services company',
      context: 'Via Accenture · Hong Kong · Capital markets',
      location: 'Hong Kong (remote)',
      bullets: [
        'Built enterprise-grade React + TypeScript patterns with Material UI, Redux Toolkit and Axios for securities exchange journeys under institutional UX constraints.',
        'Designed and shipped production DAML smart contracts with full API test coverage, bridging ledger logic and the React exchange UI.',
        'Trained 5 engineers in DAML smart-contract development, raising the engagement’s distributed-ledger capability.',
        'Engineered Cucumber + Selenium suites that cut manual QA effort by 40%, with Jest and structured code reviews as quality gates.',
        'Monitored and supported releases through Azure DevOps Pipelines in an Agile Scrum model.',
      ],
      stack: ['React', 'TypeScript', 'Material UI', 'Redux Toolkit', 'DAML', 'Cucumber', 'Selenium'],
    },
    {
      period: 'Oct 2019 — Jun 2020',
      role: 'Frontend Developer',
      org: 'Singapore-based software solutions company',
      context: 'Via Accenture · earlier stint Oct 2015 — Feb 2016',
      location: 'Cebu, Philippines',
      bullets: [
        'Architected responsive Angular applications with consistent HTML/CSS structure, integrating with backend services to deliver features end to end.',
        'Owned unit-test plans and multi-platform QA, using Jenkins to monitor deployments and diagnose pipeline failures.',
      ],
      stack: ['Angular', 'HTML', 'CSS', 'Jenkins'],
    },
    {
      period: 'Feb 2016 — Oct 2019',
      role: 'Mobile Developer',
      org: 'Philippines delivery network',
      context: 'Via Accenture · Logistics',
      location: 'Cebu, Philippines',
      bullets: [
        'Led UI development for 2 production mobile apps serving thousands of daily users, with shared HTML5, JavaScript, CSS and jQuery patterns.',
        'Set team standards for code quality, UI consistency and cross-browser compatibility — lightweight UI governance for the delivery workstream.',
      ],
      stack: ['HTML5', 'JavaScript', 'CSS', 'jQuery'],
    },
    {
      period: 'Jan 2012 — Jul 2015',
      role: 'Junior Web Developer',
      org: 'RIPE Concept (US) & Smooth Dezigns (Australia)',
      context: 'Website & design agencies',
      location: 'Cebu, Philippines',
      bullets: [
        'Delivered 30+ responsive websites for US and Australian agency clients using custom HTML5, CSS and jQuery.',
      ],
      stack: ['HTML5', 'CSS', 'jQuery'],
    },
  ],

  skills: [
    {
      title: 'Frontend & UI systems',
      note: 'The layer I am hired for',
      items: [
        'React 19',
        'Next.js (App Router)',
        'Angular',
        'React Native / Expo',
        'Redux Toolkit',
        'RxJS',
        'TypeScript',
        'Tailwind CSS',
        'Material UI',
        'SCSS',
        'Design systems',
        'Design-to-code fidelity',
      ],
    },
    {
      title: 'Full-stack & data',
      note: 'Where the frontend meets truth',
      items: [
        'Supabase',
        'PostgreSQL',
        'Row-level security',
        'Security-definer RPCs',
        'SQL migrations',
        'PL/pgSQL',
        'Offline-first sync',
        'SQLite outbox',
        'PWAs & service workers',
        'REST APIs (Axios)',
        'Excel reporting (SheetJS)',
      ],
    },
    {
      title: 'Cloud & delivery',
      note: 'Shipping, not just merging',
      items: [
        'AWS Lambda',
        'CloudFormation',
        'CodeBuild / CodeCommit',
        'Azure DevOps',
        'Jenkins',
        'GitLab',
        'GitHub Actions',
        'Cloudflare Pages',
      ],
    },
    {
      title: 'Testing & quality',
      note: 'How regressions stop',
      items: [
        'Vitest',
        'Jest',
        'React Testing Library',
        'Cucumber',
        'Selenium',
        'Browser E2E',
        'PGlite integration tests',
        'Code review standards',
      ],
    },
    {
      title: 'Leadership & domain',
      note: 'Beyond the ticket queue',
      items: [
        'UI team lead',
        'Developer coaching',
        'Spec-driven design',
        'Agile Scrum',
        'JIRA / Confluence',
        'Stakeholder communication',
        'Gen AI & prompt engineering',
        'DAML smart contracts',
        'Fintech & securities exchanges',
      ],
    },
  ],

  coreStack: [
    'TypeScript',
    'React',
    'Next.js',
    'Angular',
    'React Native',
    'PostgreSQL',
    'Supabase',
    'Tailwind',
    'Vitest',
    'AWS',
  ],

  principles: [
    {
      title: 'Spec before code',
      body: 'Locked wireframes and vague invariants become written specs, so design intent survives the first sprint and review arguments get short.',
    },
    {
      title: 'Tests are the definition of done',
      body: '1,100+ tests on the current suite, PGlite running the real migrations in-process, and CI that type-checks, tests and builds before anything deploys.',
    },
    {
      title: 'The boring path wins',
      body: 'Zero-build POS first, typed React second. Append-only ledgers and void-only corrections instead of destructive edits. Lowest-risk release, every time.',
    },
  ],

  education: {
    degree: 'B.S. Information Technology',
    school: 'University of Cebu — Banilad Campus',
    location: 'Cebu, Philippines',
    years: '2006 — 2010',
  },
};
