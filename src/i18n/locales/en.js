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
  },
  hero: {
    badge: 'Portfolio — 2026',
    location: 'Astana, Kazakhstan',
    role: 'Frontend developer<br />&amp;&nbsp;UI/UX&nbsp;designer',
    scroll: 'View work',
  },
  about: {
    index: '01 / 06',
    title: 'About me',
    p1: 'Frontend developer with 3+ years of experience building CRM systems, internal business platforms and responsive web applications on the Vue.js ecosystem — Vue 3, Nuxt.js, Pinia, Vue Router, Vite. I turn Figma designs into scalable component architecture, integrate REST APIs and optimize application performance.',
    p2: 'I also work as a UI/UX designer — delivered 80+ projects, combining engineering skills with product design expertise to build maintainable, high-quality interfaces.',
    stats: [
      { value: '3+', label: 'years in development' },
      { value: '80+', label: 'UI/UX projects' },
      { value: '240+', label: 'Vue components' },
      { value: '3', label: 'production SPAs' },
    ],
  },
  experience: {
    index: '02 / 06',
    title: 'Experience',
    educationLabel: 'Education',
    educationText: 'Software Engineering — Astana IT University, Astana, Kazakhstan · 2024',
    jobs: [
      {
        period: 'Aug 2024 — present',
        role: 'Frontend Developer & UI/UX Designer',
        company: 'KSI Factor LLP',
        points: [
          'Built and maintain 3 production Vue 3 SPAs for an infrastructure service management platform: 240+ Vue components across 50+ pages (incidents, work planning, KPI dashboards, safety, reference data).',
          'Designed an offline-first data layer (IndexedDB / Dexie, background sync, request interceptor) so field crews can work without network access.',
        ],
      },
      {
        period: 'Feb 2023 — Jul 2023',
        role: 'Frontend Developer (Intern)',
        company: 'Kazakhmys Corporation LLP',
        points: [
          'Built an Employee Welfare Management System on Vue.js for mine sites.',
          'Created 11 functional modules, including a real-time vital signs monitoring dashboard.',
          'Worked alongside a senior developer converting Figma designs into responsive Vue components.',
        ],
      },
      {
        period: 'Sep 2019 — Jul 2021',
        role: 'Graphic Designer',
        company: 'Colibri Agency',
        points: [
          'Developed branding materials, web interfaces and marketing assets for commercial clients.',
          'Delivered 80+ graphic and UI/UX design projects across various industries.',
          'Created UI mockups and prototypes using Figma and Adobe Creative Suite.',
        ],
      },
    ],
  },
  projects: {
    index: '03 / 06',
    title: 'Projects',
    badges: {
      restricted: 'Corporate access',
      viewOnly: 'Behance only',
    },
    badgeTitles: {
      restricted: 'Requires employee authorization',
      viewOnly: 'No public access — screenshots only, on Behance',
    },
    confidential: 'Confidential',
    items: [
      {
        name: 'Bloooom',
        desc: 'Production web platform — component architecture, REST API integration and a responsive interface.',
        tags: ['Vue 3', 'SPA', 'UI/UX'],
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
        name: 'Jonde',
        desc: 'Services marketplace — booking masters, tool and equipment rental, client and executor dashboards.',
        tags: ['Vue 3', 'Marketplace', 'PWA'],
      },
      {
        name: 'Jonde · API',
        desc: 'Backend API designed and built with the help of AI tools — documented in Swagger UI.',
        tags: ['Backend', 'REST API', 'AI-assisted'],
      },
    ],
    notes: [
      '* DTJ Org / DTJ Ops — internal corporate platforms; access is limited to authorized employees of the client company.',
      '** Welfare Management System — no public access, the project is under NDA; screenshots only, on Behance.',
    ],
  },
  design: {
    index: '04 / 06',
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
    index: '05 / 06',
    title: 'Skills',
    groups: [
      {
        title: 'Development',
        items: ['JavaScript (ES6+)', 'Vue.js (Vue 3)', 'Nuxt.js', 'HTML5', 'CSS3 / SCSS'],
      },
      {
        title: 'Ecosystem & tools',
        items: ['Pinia', 'Vue Router', 'Vite', 'REST API', 'Naive UI', 'IndexedDB / Dexie'],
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
    index: '06 / 06',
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
