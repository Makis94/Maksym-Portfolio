import type { Project, TimelineYear } from '@/types'

export const projects: Project[] = [
  {
    id: '1',
    title: 'Svelte Awesome Animate',
    description: 'On-demand service marketplace — post any task (cleaning, repairs, web design), get offers from verified local Taskers, and pay securely. Available on iOS & Android.',
    tags: ['Svelte', 'Animation', 'Marketplace'],
    liveUrl: 'https://sosbooking.com/',
    featured: true,
    gradient: 'from-violet-600 to-cyan-500',
    image: 'https://api.microlink.io/?url=https%3A%2F%2Fsosbooking.com&screenshot=true&meta=false&embed=screenshot.url',
  },
  {
    id: '2',
    title: 'CREW Barbershop',
    description: 'Barbershop chain website with online booking, masters showcase, and service catalog.',
    tags: ['React', 'Next.js', 'Prisma', 'PostgreSQL'],
    liveUrl: 'https://iconic-crew.com/',
    featured: true,
    gradient: 'from-pink-600 to-orange-500',
    image: 'https://api.microlink.io/?url=https%3A%2F%2Ficonic-crew.com&screenshot=true&meta=false&embed=screenshot.url',
  },
  {
    id: '3',
    title: '🐎 Horse Racing Simulator',
    description: 'Fun horse racing simulator built on pure random — pick your horse and watch the race!',
    tags: ['Vue', 'Vite', 'Vercel', '🎲 Just for Fun'],
    liveUrl: 'https://horse-racing-game-orcin.vercel.app',
    githubUrl: 'https://github.com/Makis94/Horse-Racing-Game/tree/main/racingGame',
    featured: false,
    gradient: 'from-emerald-500 to-teal-600',
    image: 'https://api.microlink.io/?url=https%3A%2F%2Fhorse-racing-game-orcin.vercel.app&screenshot=true&meta=false&embed=screenshot.url&force=true',
  },
]

export const timelineProjects: TimelineYear[] = [
  {
    year: 2026,
    projects: [
      {
        id: 'wimex',
        title: 'WIMEX',
        description: 'Web application for a German corporation. Performance optimisation, new features with latest Nuxt UI standards, heavy focus on AI agents in development workflow.',
        tags: ['Vue 3', 'Nuxt', 'WebSockets', 'Pinia'],
        period: '2026 – Present',
      },
    ],
  },
  {
    year: 2025,
    projects: [
      {
        id: 'astreya',
        title: 'Astreya',
        description: 'Google offices support application (India, USA). High code-quality standards per Google requirements, collaborated with a global team of 30+ engineers.',
        tags: ['React', 'REST API'],
        period: '10/2025 – Present',
      },
      {
        id: 'tonguebox',
        title: 'tongueBOX',
        description: 'Gambling Telegram Mini App with blockchain integration via TON API. Full-stack: Next.js frontend, .NET + Node.js backend, PostgreSQL, AI-assisted with v0.',
        tags: ['Next.js', '.NET', 'Node.js', 'PostgreSQL', 'TON API'],
        period: '2025',
      },
    ],
  },
  {
    year: 2023,
    projects: [
      {
        id: 'ixmap',
        title: 'Ixmap',
        description: 'Application for working with complex geometries on maps. Led architectural decisions, new component development, and performance optimisation for large spatial datasets.',
        tags: ['Vue 3', 'Quasar', 'MapLibre', 'GraphQL', 'Turf.js'],
        period: '2023 – 01/2026',
      },
      {
        id: 'simple-cater',
        title: 'Simple Cater',
        description: 'American catering service platform built on Vue. Focused on optimising existing code and delivering new features.',
        tags: ['Vue', 'REST API'],
        period: '2023',
      },
    ],
  },
  {
    year: 2022,
    projects: [
      {
        id: 'human-cloud',
        title: 'Human Cloud',
        description: 'React v18 + RTK-based web application with Tailwind CSS styling.',
        tags: ['React', 'RTK', 'Tailwind'],
        period: '2022 – 2023',
      },
      {
        id: 'sinevo',
        title: 'Sinevo',
        description: 'Server-side rendered web application with optimal SEO and fast content delivery. Implemented caching strategies and API optimisations.',
        tags: ['Next.js', 'SSR', 'SEO'],
        period: '2022 – 2023',
      },
    ],
  },
  {
    year: 2021,
    projects: [
      {
        id: 'vision-tree',
        title: 'Vision Tree',
        description: 'Media project focused on parsing and displaying large JSON datasets. Vue 3 frontend with Cypress and Vitest for quality assurance.',
        tags: ['Vue 3', 'Cypress', 'Vitest'],
        period: '2021 – 2022',
      },
    ],
  },
  {
    year: 2019,
    projects: [
      {
        id: 'nova-post',
        title: 'Nova Post',
        description: 'Web application for Nova Post delivery services including a WebView build for mobile platforms. REST API integrations and performance optimisation.',
        tags: ['Vue', 'Vuex', 'WebView', 'REST API'],
        period: '2019 – 2021',
      },
    ],
  },
  {
    year: 2018,
    projects: [
      {
        id: 'additional',
        title: '10+ Additional Projects',
        description: 'Landing pages, Node.js parsers, and backend services. Participated in backend development using Express.js and Nest.js across various client projects.',
        tags: ['Node.js', 'Express.js', 'NestJS', 'Landings'],
        period: '2018 – 2026',
      },
    ],
  },
]
