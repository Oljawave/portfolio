export default {
  meta: {
    title: 'Olzhas Gabdullin — Frontend Developer & UI/UX Designer',
    description:
      'Olzhas Gabdullin — Frontend developer (Vue.js) and UI/UX designer. Portfolio, work experience and projects.',
  },
  marquee: 'FRONTEND DEVELOPER · UI/UX DESIGNER · ASTANA, KAZAKHSTAN · VUE.JS ECOSYSTEM · ',
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
    write: 'Get in touch',
    resumeRu: 'Download resume (Russian)',
    resumeEn: 'Download resume (English)',
  },
  hero: {
    badge: 'Portfolio — 2026',
    location: 'Astana, Kazakhstan',
    role: 'Frontend developer<br />&amp;&nbsp;UI/UX&nbsp;designer',
    scroll: 'View work',
  },
  about: {
    index: '01 / 07',
    title: 'About me',
    paragraphs: [
      "I'm a Frontend developer with 3+ years of experience, focused on the Vue ecosystem (Vue 3, Nuxt, Pinia, Vite). I specialize in complex internal products: CRM systems and business platforms.",
      "My main strength is where engineering meets design. With 80+ UI/UX projects behind me, I understand designers well, don't need to ask about every pixel, and build interfaces that are convenient for users and easy to maintain in code.",
      'I actively build AI tools into my work (Claude Code with custom agents, Copilot) — they help me get through routine work faster, do deep refactoring and spend more attention on architecture and quality.',
    ],
    stats: [
      { value: '3+', label: 'years in development' },
      { value: '80+', label: 'UI/UX projects' },
      { value: '240+', label: 'Vue components' },
      { value: '3', label: 'production SPAs' },
    ],
  },
  experience: {
    index: '02 / 07',
    title: 'Experience',
    total: '2 years 8 months of experience',
    educationLabel: 'Education',
    educationText: 'Software Engineering — Astana IT University, Astana, Kazakhstan · 2024',
    jobs: [
      {
        period: 'Jun 2024 — Aug 2026',
        role: 'Middle Frontend Developer',
        company: 'KSI Factor LLP',
        points: [
          'Contributed to two production enterprise SPA platforms — Service 360 Ops and Service 360 Org — for managing requests, resources and service objects, including an offline-first PWA module for field staff.',
          'Built and maintained frontend on Vue 3 (Composition API) with a feature-sliced architecture (features/shared/app); shipped 10+ functional modules — analytics dashboard, incidents, defects, inspections, repairs, KPIs, resource planning, safety.',
          'Designed an offline-first architecture on IndexedDB (Dexie): local draft storage, a sync queue with retry logic and automatic replay on reconnect; set up PWA (vite-plugin-pwa, Workbox, Background Sync API).',
          'Implemented an access/refresh token authentication flow with automatic token refresh via axios interceptors and role-based access control (RBAC) at the router and UI-component level; built a reusable library of 25+ UI components on top of Naive UI.',
          'Integrated REST APIs with the backend and an external 1C system, implemented Excel export (ExcelJS/XLSX), state management with Pinia, and covered critical business logic with unit tests (Vitest).',
          'Independently built a CRM system, Bloom Manager, for a flower business on Vue 3: order management, inventory tracking, branches and a business-metrics dashboard with Chart.js.',
        ],
      },
      {
        period: 'Feb 2023 — Jun 2023',
        role: 'Junior Frontend Developer',
        company: 'Kazakhmys Corporation LLP',
        points: [
          'Contributed to an internal enterprise employee self-service portal on Vue.js 3 — 10+ functional modules: authentication, personal dashboard, surveys, meal accounting, PPE issuance, labor safety, medical records, work clearance, employee requests, manager appointment booking, phone directory, admin panel and reporting.',
          'Built UI components and pages on Vue.js 3 (Composition API), routing via Vue Router and state management with Vuex / Pinia; integrated frontend with the backend via REST API and Axios, implemented the authentication flow.',
          'Designed the UI/UX of all core screens in Figma to match corporate branding and built responsive interfaces for various screen resolutions.',
        ],
      },
    ],
  },
  projects: {
    index: '03 / 07',
    title: 'Projects',
    badges: {
      restricted: 'Corporate access',
      viewOnly: 'Behance only',
      closed: 'No public link',
    },
    badgeTitles: {
      restricted: 'Requires employee authorization',
      viewOnly: 'No public access — screenshots only, on Behance',
      closed: 'No public link available',
    },
    confidential: 'Confidential',
    more: 'Read more',
    less: 'Show less',
    gallery: { open: 'Open screenshot {n}', close: 'Close', prev: 'Previous', next: 'Next', alt: '{name} — screenshot {n}' },
    items: [
      {
        name: 'Jonde',
        desc: 'Services marketplace — booking masters, tool and equipment rental, client and executor dashboards.',
        tags: ['Vue 3', 'Marketplace', 'PWA'],
      },
      {
        name: 'Jonde · Mobile App',
        desc: 'A native marketplace app for iOS and Android — built without Swift, Kotlin or React Native. One Vue 3 codebase: the PWA is wrapped in a native shell with Capacitor, with device features accessed through its plugins. One codebase for the web and both mobile platforms.',
        tags: ['Vue 3', 'Capacitor', 'PWA', 'iOS', 'Android'],
      },
      {
        name: 'Jonde · API',
        desc: 'Backend API designed and built with the help of AI tools — documented in Swagger UI.',
        tags: ['Backend', 'REST API', 'AI-assisted'],
      },
      {
        name: 'Bloooom',
        desc: 'Production web platform — component architecture, REST API integration and a responsive interface.',
        tags: ['Vue 3', 'SPA', 'UI/UX'],
      },
      {
        name: 'Bloooom · Telegram Bot',
        desc: 'Built a Telegram bot and its Mini App — place and track orders right inside Telegram, no need to open the website.',
        tags: ['Telegram Bot', 'Mini App', 'Vue 3'],
      },
      {
        name: 'DTJ · Org',
        desc: 'Corporate infrastructure service management platform — organization module: reference data, safety, work planning.',
        tags: ['Vue 3', 'IndexedDB', 'Offline-first'],
      },
      {
        name: 'DTJ · Ops',
        desc: 'Corporate infrastructure service management platform — operations module: incidents and KPI dashboards.',
        tags: ['Vue 3', 'KPI', 'Realtime'],
      },
      {
        name: 'Welfare Management System',
        desc: 'Employee welfare management system for Kazakhmys Corporation mine sites — vital signs monitoring, PPE issuance, health data access.',
        tags: ['Vue.js', 'Kazakhmys', '11 modules'],
      },
      {
        name: 'RECCOM · CRM',
        desc: 'A CRM system for RECCOM, a recruitment agency with 21 years of placing executives and experts in Kazakhstan and the CIS. Clients, vacancies and a candidate pipeline from first contact to offer, recruiter tasks and calendar, a database of 50,000+ resumes with full-text and AI search, networking and reports.',
        tags: ['CRM', 'HR-tech', 'AI search'],
      },
    ],
    notes: [
      '* DTJ Org / DTJ Ops — internal corporate platforms; access is limited to authorized employees of the client company.',
      '** Welfare Management System — no public access, the project is under NDA; screenshots only, on Behance.',
    ],
  },
  freelance: {
    index: '04 / 07',
    title: 'Freelance & personal projects',
    items: [
      { name: 'Madiyar', desc: 'Portfolio website for a wedding photographer: work, services and booking.' },
      { name: 'Jaryq Cut', desc: 'Landing page for a desktop app that auto-edits video: audio sync and defect detection.' },
      { name: 'Jonde', desc: 'Landing page for a services marketplace, for clients and pros, in Kazakh and Russian.' },
      { name: 'Serpin', desc: 'Workout and nutrition diary: weekly plan, calories from a photo and AI coach tips. Installs on your phone like an app.' },
    ],
  },
  design: {
    index: '05 / 07',
    title: 'More work',
    items: [
      {
        title: 'Behance',
        desc: '80+ graphic and UI/UX design projects',
      },
      {
        title: 'GitHub',
        desc: 'Code, components and open experiments',
      },
    ],
  },
  skills: {
    index: '06 / 07',
    title: 'Skills',
    groups: [
      {
        title: 'Development',
        items: ['JavaScript (ES6+)', 'TypeScript', 'Vue.js (Vue 3)', 'Nuxt.js', 'HTML5', 'CSS3 / SCSS', 'PostgreSQL (SQL) / Supabase'],
      },
      {
        title: 'Ecosystem & tools',
        items: ['Pinia', 'Vue Router', 'Vite', 'Axios', 'REST API / Postman', 'Naive UI', 'IndexedDB / Dexie', 'Docker', 'Vercel / Cloudflare / AWS', 'Claude Code'],
      },
      {
        title: 'Design',
        items: ['Figma', 'Adobe Creative Suite', 'UI/UX design', 'Prototyping'],
      },
      {
        title: 'Languages',
        items: ['Kazakh — native', 'Russian — native / fluent', 'English — C1 / fluent'],
      },
    ],
  },
  contact: {
    index: '07 / 07',
    title: 'Contact',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    locationValue: 'Astana, Kazakhstan',
    socialsLabel: 'Socials',
  },
  footer: {
    rights: 'Olzhas Gabdullin',
    top: 'Back to top ↑',
  },
  lang: {
    en: 'EN',
    ru: 'RU',
    kk: 'KZ',
  },
}
