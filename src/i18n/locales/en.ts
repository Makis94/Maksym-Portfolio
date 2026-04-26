const en = {
  name: 'Maksym',
  nav: {
    about: 'About',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
    cta: 'Get in touch',
  },
  hero: {
    badge: 'Open to new projects',
    greeting: "Hi, I'm",
    role: 'Full-Stack Developer',
    tagline: 'Building products that work — fast, beautiful, reliable.',
    viewWork: 'View my work',
    downloadCV: 'Download CV',
  },
  about: {
    label: 'About me',
    title: 'Who I am',
    subtitle: 'A bit about my journey and approach to work.',
    bio1: "Full-Stack Developer with 7+ years of commercial experience. Deep expertise in React and Vue 3, with strong Next.js and Node.js skills. Skilled in architectural design, state management, and microfrontend solutions.",
    bio2: 'Extensive experience building applications with complex maps and geospatial data. Previously involved in backend development with Node.js and NestJS. Strong focus on performance optimization.',
    bio3: 'Proven track record mentoring junior developers through code reviews and pair programming. Hands-on experience with AI agents in production projects.',
    facts: {
      location: 'Location',
      languages: 'Languages',
      languagesValue: 'EN · RU · UK',
      experience: 'Experience',
      experienceValue: '7+ years',
      focus: 'Focus',
      focusValue: 'Frontend / Full-Stack',
    },
  },
  projects: {
    label: 'Work',
    title: 'Featured projects',
    subtitle: 'Projects I am proud of. Each one solves a real problem.',
    code: 'Code',
    live: 'Live',
    items: {
      '1': {
        title: 'SOSbooking',
        description: 'On-demand service marketplace — post any task (cleaning, repairs, web design), get offers from verified local Taskers, and pay securely. Available on iOS & Android.',
      },
      '2': {
        title: 'CREW Barbershop',
        description: 'Mobile-first barbershop chain website with online appointment booking, masters showcase, and service catalog.',
      },
      '3': {
        title: '🐎 Horse Racing Simulator',
        description: '🎲 Pure-random horse racing simulator — pick your horse and watch the race unfold. Built just for fun!',
      },
    },
  },
  skills: {
    label: 'Stack',
    title: 'Technologies',
    subtitle: 'Tools I work with every day.',
    categories: {
      frontend: 'Frontend',
      backend: 'Backend',
      ai: 'AI Tools',
    },
    levels: ['', 'Beginner', 'Basic', 'Good', 'Advanced', 'Expert'],
  },
  contact: {
    label: 'Contact',
    title: "Let's work together",
    subtitle: 'Open to freelance projects, full-time positions and interesting collaborations.',
    description: 'Have an idea for a project? Want to discuss collaboration?\nJust write — I reply within 24 hours.',
    sendEmail: 'Send an email',
  },
  timeline: {
    label: 'History',
    title: 'All projects',
  },
  footer: {
    builtWith: 'Built with React + Framer Motion.',
  },
} as const

export default en
