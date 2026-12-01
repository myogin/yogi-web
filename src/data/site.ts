// Single place for profile data. Edit here; every page reads from this file.
// Source: LinkedIn export (Profile.pdf). Items marked TODO need your input.

export const site = {
  name: 'Yogi Nugraha',
  role: 'Senior Full-Stack Engineer',
  url: 'https://yoginugraha.com',
  location: 'Bali, Indonesia',
  timezone: 'Asia/Makassar', // WITA, UTC+8
  description:
    'Yogi Nugraha is a Senior Full-Stack Engineer based in Bali, building web platforms, ERP systems and AI automations with Laravel, Nuxt and Astro.',
  tagline:
    'I build web platforms, ERP systems and AI automations with Laravel, Nuxt and Astro — for teams in Singapore and Bali.',
  availability: 'Available for freelance projects',
  codingSince: 2015,
  resume: '/resume.pdf',
  avatar: '/images/avatar.jpg', // square 400×400, used in bento + blog footer
  portrait: '/images/portrait.jpg', // 4:5 800×1000, used on /about
};

export const socials = {
  email: 'yoginugraha19@gmail.com',
  whatsapp: 'https://wa.me/62895342574617',
  linkedin: 'https://www.linkedin.com/in/myogin/',
  github: 'https://github.com/myogin', // TODO: confirm GitHub username
};

export type Role = {
  company: string;
  title: string;
  start: string;
  end: string;
  location: string;
  stack?: string[];
  highlights: string[];
};

// Ordered: current roles first, then past roles (newest first).
export const experience: Role[] = [
  {
    company: 'Legacy FA Pte. Ltd.',
    title: 'Senior Full-Stack Developer',
    start: 'Feb 2023',
    end: 'Present',
    location: 'Singapore',
    // TODO: replace with real stack + 2–4 outcome-driven highlights (what you built, scale, impact).
    stack: ['Laravel', 'Nuxt', 'AWS'],
    highlights: [
      'Lead full-stack development of the company’s web platforms, from API design to production deployment.',
      'Own infrastructure on AWS (EC2, S3) and the release process for internal and client-facing apps.',
    ],
  },
  {
    company: 'Meru Bali',
    title: 'Software Engineer',
    start: 'Feb 2020',
    end: 'Present',
    location: 'Bali',
    // TODO: add concrete outcomes (e.g. modules in the ERP, hours saved by automations) and the AI tools you use.
    stack: ['Astro', 'ERP', 'AI Automation'],
    highlights: [
      'Build and maintain the company website with Astro.',
      'Develop and maintain the ERP system that runs the company’s day-to-day operations.',
      'Design AI-powered automations that remove repetitive manual work from business workflows.',
      'Started out handling network installation and software, hardware and server maintenance.',
    ],
  },
  {
    company: 'Grune Teknologi Indonesia',
    title: 'Full-Stack Developer',
    start: 'Aug 2021',
    end: 'Feb 2023',
    location: 'Denpasar, Bali',
    stack: ['Laravel', 'Nuxt', 'WordPress'],
    highlights: [
      'Built web applications end-to-end with Laravel and Nuxt.js.',
      'Turned Adobe XD designs into production frontends and converted static HTML into WordPress themes.',
      'Wrote unit tests, handled deployments and shipped iterations from client feedback.',
    ],
  },
];

export const earlierRoles = [
  {
    company: 'CV Harmoni Permata',
    title: 'Full-Stack Developer',
    period: '2017 – 2018',
    note: 'Hospitality & government apps with Slim, Eloquent, CodeIgniter and WordPress.',
  },
  {
    company: 'Gekan Media Solution',
    title: 'Co-Founder',
    period: '2015 – 2016',
    note: 'My first company — handled sales, builds and deployments for WordPress clients.',
  },
  {
    company: 'Pilar Kreatif Studio',
    title: 'Software Engineer',
    period: '2015',
    note: 'WordPress sites, keyword research and on/off-page SEO.',
  },
];

export const education = [
  {
    school: 'Institut Teknologi dan Bisnis STIKOM Bali',
    degree: 'Bachelor’s degree, Information Technology',
    period: '2016 – 2020',
  },
  {
    school: 'SMK Negeri 1 Denpasar',
    degree: 'Information Technology',
    period: '2013 – 2016',
  },
];

// TODO: adjust to your real day-to-day stack.
export const skills: { group: string; items: string[] }[] = [
  { group: 'Backend', items: ['PHP', 'Laravel', 'Slim', 'CodeIgniter', 'REST APIs', 'MySQL', 'ERP Systems'] },
  { group: 'Frontend', items: ['Vue', 'Nuxt', 'Astro', 'JavaScript', 'Tailwind CSS', 'WordPress'] },
  { group: 'Mobile & AI', items: ['React Native', 'LLM APIs', 'AI Automation', 'Workflow Automation'] },
  { group: 'Cloud & Ops', items: ['AWS EC2', 'AWS S3', 'Linux', 'CI/CD', 'Unit Testing'] },
];

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
];
