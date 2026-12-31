// =====================================================================
// Centralized Portfolio Data — Niskarsh Mani Pandey
// Update links or add resumeUrl ('/resume.pdf') anytime from this file.
// =====================================================================

export const PERSONAL_INFO = {
  name: 'Niskarsh Mani Pandey',
  brand: 'Niskarsh',
  role: 'Frontend Developer',
  location: 'Greater Noida, Uttar Pradesh',
  phone: '+91 8707377528',
  whatsappNumber: '918707377528',
  email: 'niskarshmanipandey20@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/niskarsh-mani-pandey-013620249/',
  githubUrl: 'https://github.com/niskarshpandey',
  // Place your latest resume PDF inside /public/resume.pdf and set:
  // resumeUrl: '/resume.pdf',
  resumeUrl: '/resume.pdf',
  summary:
    'Frontend Developer with 1+ year of experience contributing to enterprise web applications and database-driven workflows. Hands-on experience with React.js, JavaScript, Redux Toolkit, and Tailwind CSS, including government accounting and HRMS modules. Also experienced in Oracle Forms & Reports, SQL, and Oracle database support.',
  highlights: [
    { value: '1+ Year', label: 'Enterprise Experience' },
    { value: 'CAG & HRMS', label: 'Production Modules' },
    { value: 'React + SQL', label: 'Frontend & Database' },
    { value: 'B.Tech CSE', label: 'AKTU · 2022–2025' },
  ],
};

export const EXPERIENCE = [
  {
    company: 'iONE IT Solutions Pvt. Ltd.',
    role: 'Frontend Developer',
    location: 'Greater Noida, India',
    period: 'Sep 2025 – Present',
    badge: 'Present',
    modules: [
      {
        title: 'GAMS – Government Accounts Management System (CAG of India)',
        tag: 'Enterprise Web App',
        points: [
          'Contributed to responsive React.js and Tailwind CSS interfaces for accounting and audit workflows, including ledger views, financial tables, and dynamic forms.',
          'Integrated frontend components with backend data services and implemented filtering, sorting, pagination, and reusable UI components.',
        ],
        stack: ['React.js', 'Tailwind CSS', 'REST APIs', 'Dynamic Forms'],
      },
      {
        title: 'HRMS – Human Resource Management System',
        tag: 'Internal Platform',
        points: [
          'Developed employee profile, attendance, and leave application screens; used Redux Toolkit to manage employee data, form state, and UI updates.',
        ],
        stack: ['React.js', 'Redux Toolkit', 'JavaScript (ES6+)', 'Tailwind CSS'],
      },
      {
        title: 'Oracle Forms & Reports / Database Support',
        tag: 'Enterprise & DB',
        points: [
          'Maintained and customized enterprise forms and reports; extracted operational data using SQL and supported Oracle 19c installation, configuration, and maintenance.',
          'Collaborated with senior developers to troubleshoot enterprise issues and understand legacy workflows.',
        ],
        stack: ['Oracle Forms & Reports', 'Oracle 19c', 'SQL'],
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'clientflow-crm',
    title: 'ClientFlow CRM – Business Operations Dashboard',
    subtitle: 'AI-assisted personal project',
    category: 'Full-Stack Web App',
    displayUrl: 'clientflow-cedar-demo.pages.dev',
    screenshots: [
      {
        id: 'tour',
        label: 'Product Tour',
        src: '/images/clientflow-tour.jpg',
        alt: 'ClientFlow CRM product tour showing the main dashboard workspace and deadline pipeline',
        caption: 'ClientFlow CRM — Product Tour & Dashboard Overview',
      },
      {
        id: 'demo',
        label: 'Role Selector',
        src: '/images/clientflow-demo.png',
        alt: 'ClientFlow CRM live read-only demo role selector for Manager and Employee views',
        caption: 'ClientFlow CRM — Read-Only Manager & Employee Demo Views',
      },
    ],
    points: [
      'Defined and deployed a role-based CRM and operations dashboard for managing leads, clients, projects, tasks, and workspaces, featuring Manager and Employee read-only demo views.',
      'Validated user flows, API health endpoints, and iterative bug fixes across frontend and backend; configured automated keep-alive monitoring for zero-cost hosting.',
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Node.js',
      'Express',
      'PostgreSQL (Neon)',
      'Prisma',
    ],
    hosting: 'Cloudflare Pages & Render',
    links: [
      { label: 'Live Demo', url: 'https://clientflow-cedar-demo.pages.dev/', primary: true },
      { label: 'Product Tour', url: 'https://clientflow-v1-tour.pages.dev/', primary: false },
      { label: 'GitHub', url: 'https://github.com/niskarshpandey/clientflow-showcase', primary: false },
    ],
  },
  {
    id: 'food-delivery',
    title: 'Food Delivery Web Platform',
    subtitle: 'Responsive Ordering Interface',
    category: 'Frontend Application',
    displayUrl: 'food-delivery-reactsite.netlify.app',
    screenshots: [
      {
        id: 'menu',
        label: 'Menu UI',
        src: '/images/food-delivery.jpg',
        alt: 'Food Delivery Web Platform interface with category filtering, search, veg/non-veg indicators, and cart badge',
        caption: 'Food Delivery Web Platform — Menu Filtering & Cart Interface',
      },
    ],
    points: [
      'Created a responsive food ordering interface using React.js, Redux Toolkit, and Tailwind CSS, with menu filtering, cart quantity updates, and price calculations; deployed on Netlify.',
    ],
    stack: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Netlify'],
    hosting: 'Netlify',
    links: [
      { label: 'Live Demo', url: 'https://food-delivery-reactsite.netlify.app/', primary: true },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Frontend',
    icon: 'code',
    description: 'Modern UI architecture, state management & responsive layouts',
    skills: [
      'React.js',
      'TypeScript (basic)',
      'JavaScript (ES6+)',
      'Redux Toolkit',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Vite',
    ],
  },
  {
    title: 'Enterprise & Database',
    icon: 'database',
    description: 'Database-driven workflows, reporting & SQL operations',
    skills: [
      'Oracle Forms & Reports',
      'Oracle 19c',
      'SQL',
      'PostgreSQL (Neon)',
      'MySQL (basic)',
    ],
  },
  {
    title: 'Tools & Deployment',
    icon: 'tools',
    description: 'Version control, API testing & cloud hosting platforms',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Postman',
      'REST APIs',
      'Cloudflare Pages',
      'Render',
      'Netlify',
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
    period: '2022 – 2025',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'First Prize, Business Model Canvas Workshop',
    description: 'Recognized for presenting an innovative digital solution.',
  },
];
