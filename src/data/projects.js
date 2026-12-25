export const projects = [
  {
    id: 0,
    num: '01',
    slug: 'ai-interview-platform',
    name: 'AI Interview Platform',
    subtitle: 'Full-Stack AI Assessment',
    shortDesc: 'Generates tailored interview questions, evaluates answers with Gemini AI, and scores candidates in real time.',
    desc: 'An AI-driven interview system that generates role-specific questions, evaluates candidate responses using Gemini, and delivers real-time scoring and structured feedback.',
    highlights: [
      'Dynamic technical & behavioral question generation powered by Gemini API',
      'Real-time answer evaluation with instant rubric-based scoring',
      'Clean candidate dashboard built with React and Node.js backend'
    ],
    tags: ['React', 'Node', 'Gemini'],
    year: '2025',
    image: '/projects/Ai interview/home.png',
    gallery: [
      { label: 'Home', src: '/projects/Ai interview/home.png' },
      { label: 'Mock Interview', src: '/projects/Ai interview/mock interview.png' },
      { label: 'Mock Screen 1', src: '/projects/Ai interview/mock interview 1.png' },
      { label: 'Mock Screen 2', src: '/projects/Ai interview/mock interview 2.png' },
      { label: 'Live Interview', src: '/projects/Ai interview/real interview screen.png' },
      { label: 'Live Screen 1', src: '/projects/Ai interview/real interview screen 1.png' },
      { label: 'Live Screen 2', src: '/projects/Ai interview/real interview screen 2.png' },
      { label: 'Live Screen 3', src: '/projects/Ai interview/real interview screen 3.png' },
      { label: 'Live Screen 4', src: '/projects/Ai interview/real interview screen 4.png' }
    ],
    codeLabel: 'AI // INTERVIEW',
    liveUrl: '',
    repoUrl: ''
  },
  {
    id: 1,
    num: '02',
    slug: 'balvirt',
    name: 'Balvirt',
    subtitle: 'Business Website',
    shortDesc: 'High-conversion business website for a ventilation brand engineered for speed, product clarity, and lead capture.',
    desc: 'A business website for a ventilation brand — engineered for speed, product clarity, and customer conversion with a PHP and MySQL backend.',
    highlights: [
      'Responsive product showcase tailored for industrial & commercial buyers',
      'Fast server-rendered pages backed by PHP & MySQL inquiry management',
      'SEO-friendly structure focused on lead generation and clarity'
    ],
    tags: ['PHP', 'MySQL'],
    year: '2024',
    image: '/projects/Balvirt/home.png',
    codeLabel: 'WEB // BRAND',
    liveUrl: '',
    repoUrl: ''
  },
  {
    id: 2,
    num: '03',
    slug: 'smart-ventilation',
    name: 'Smart Ventilation',
    subtitle: 'Embedded IoT Telemetry',
    shortDesc: 'ESP32-powered air quality monitor that automates ventilation and streams live sensor telemetry to ThingSpeak.',
    desc: 'An IoT system built on ESP32 that continuously monitors indoor air quality, triggers automated airflow control, and streams live telemetry to ThingSpeak.',
    highlights: [
      'Real-time gas, temperature, and air-quality sensing on ESP32',
      'Automated fan/ventilation actuation based on threshold rules',
      'Cloud telemetry visualization & historical logging via ThingSpeak'
    ],
    tags: ['ESP32', 'IoT', 'ThingSpeak'],
    year: '2024',
    image: '/projects/Smart Ventilation/iot.jpg',
    gallery: [
      { label: 'Hardware', src: '/projects/Smart Ventilation/iot.jpg' },
      { label: 'Dashboard', src: '/projects/Smart Ventilation/dashboard.jpg' },
      { label: 'Home UI', src: '/projects/Smart Ventilation/home.jpg' },
      { label: 'Monitor View', src: '/projects/Smart Ventilation/home.2jpg.jpg' }
    ],
    codeLabel: 'IOT // ESP32',
    liveUrl: '',
    repoUrl: ''
  },
  {
    id: 3,
    num: '04',
    slug: 'task-manager',
    name: 'Task Manager',
    subtitle: 'Workspace Productivity App',
    shortDesc: 'Full-stack productivity app with JWT authentication, team workspaces, and seamless task synchronization.',
    desc: 'A full-stack productivity application featuring secure JWT authentication, organized workspaces, priority tracking, and real-time task synchronization.',
    highlights: [
      'Secure user authentication and session handling with JWT',
      'Workspace-based task boards with status and priority filtering',
      'Persistent MongoDB storage with responsive React UI'
    ],
    tags: ['React', 'MongoDB', 'JWT'],
    year: '2023',
    image: '/projects/task-manager.png',
    codeLabel: 'APP // MERN',
    liveUrl: '',
    repoUrl: ''
  },
  {
    id: 4,
    num: '05',
    slug: 'nptel-ebusiness',
    name: 'NPTEL E-Business',
    subtitle: 'NPTEL Course Study Portal',
    shortDesc: 'Interactive NPTEL E-Business preparation site with structured weekly modules, key notes, and quick practice.',
    desc: 'A dedicated NPTEL E-Business course companion web application featuring organized weekly lecture notes, concept summaries, and exam-focused practice.',
    highlights: [
      'Week-by-week structured E-Business notes for quick exam revision',
      'Interactive practice interface designed for NPTEL assignments',
      'Fast, mobile-friendly static deployment hosted on Netlify'
    ],
    tags: ['Web', 'NPTEL', 'Netlify'],
    year: '2025',
    image: '/projects/NPTEL/E-business.png',
    codeLabel: 'NPTEL // E-BIZ',
    liveUrl: 'https://tn-ebusiness.netlify.app/',
    repoUrl: ''
  },
  {
    id: 5,
    num: '06',
    slug: 'english-for-thesis',
    name: 'English for Thesis',
    subtitle: 'NPTEL Academic Writing Portal',
    shortDesc: 'NPTEL English for Research & Thesis Writing web app with curated academic writing guides and practice.',
    desc: 'An NPTEL study portal for English for Research & Thesis Writing — organizing academic structure, grammar rules, and practice modules into a clean web interface.',
    highlights: [
      'Module-wise thesis and research paper writing reference guides',
      'Interactive practice and revision flow for NPTEL learners',
      'Responsive single-page experience deployed live on Netlify'
    ],
    tags: ['Web', 'NPTEL', 'Netlify'],
    year: '2025',
    image: '/projects/NPTEL/English.png',
    gallery: [
      { label: 'Home', src: '/projects/NPTEL/English.png' },
      { label: 'Modules', src: '/projects/NPTEL/english 2.png' }
    ],
    codeLabel: 'NPTEL // THESIS',
    liveUrl: 'https://englishforthesis.netlify.app/',
    repoUrl: ''
  }
];
