// ─── Portfolio Data ───────────────────────────────────────────────────────────
// Edit this file to update all portfolio content. This is the single source of truth.

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface Skill {
  label: string;
  category: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  type?: string;
  period: string;
  location: string;
  highlights: string[];
}

export type ProjectTier = 1 | 2 | 3;

export interface Project {
  name: string;
  client?: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
  tier: ProjectTier; // 1 = flagship, 2 = secondary, 3 = research/compact
  stats?: { label: string; value: string }[];
  links?: { label: string; url: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface WritingItem {
  title: string;
  summary: string;
  tags: string[];
  url?: string;
}

// ─── Personal Info ────────────────────────────────────────────────────────────
export const PERSONAL = {
  name: 'Ariyan Ashfaque',
  fullName: 'Md Ariyan Ashfaque Mostafa',
  title: 'Senior Software Engineer',
  tagline: 'From architecture to deployment.',
  heroProof: 'Deployed to 4+ countries · Used by thousands',

  // About — first-person narrative, not a LinkedIn summary
  about: `I've spent the last five years building one thing: software that actually ships to real people, at real scale. Not demos. Not prototypes. Platforms.

My day-to-day is Angular and TypeScript — but what I'm really doing is designing the state layer, the data flow, and the architecture that lets a 10-person team move without stepping on each other. I went from writing the first component of BOG PRO to leading the squad that maintains it across four countries.

I have a thing for maps. Three separate repos and one production platform later, I'd call geospatial engineering a genuine speciality — not just "used Google Maps once." Rendering 1,000–2,000 live markers, custom clustering, polygon zone management — this is where I've spent serious hours.

Before I was building, I was asking questions on Stack Overflow. Since 2019. That's where I learned Angular properly, where I figured out RxJS, where I got humbled by state management and then fixed it. I still answer questions there when I can.

I use AI tools every day — Copilot and Claude in my actual workflow, not just for show. It's changed how I review code, draft architecture docs, and debug production issues.

If there's a theme: I care more about the work than the profile.`,

  signatureSkill: {
    label: 'Geospatial engineering at scale',
    points: [
      ' 1,000–2,000 live map markers',
      ' Custom clustering & polygon zones',
      ' Offline-capable field applications',
    ],
  },

  location: 'Dhaka, Bangladesh',
  email: 'ariyanashfaquemo@gmail.com',
  phone: '+8801643362106',

  contactCloser: `I'm looking for senior engineering or team lead roles where I can own the architecture end-to-end — not just implement tickets. Angular, Firebase, GCP, cross-platform mobile — these are the tools; the real work is systems thinking.`,

  socials: [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ariyan-ashfaque/',
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/ariyanashfaque',
      icon: 'github',
    },
    {
      label: 'Stack Overflow',
      url: 'https://stackoverflow.com/users/11912821/ariyan-ashfaque-mostafa',
      icon: 'stackoverflow',
    },
  ] as SocialLink[],
};

// ─── Skills ───────────────────────────────────────────────────────────────────
export const SKILLS: Skill[] = [
  { label: 'Angular', category: 'Frontend' },
  { label: 'TypeScript', category: 'Frontend' },
  { label: 'RxJS', category: 'Frontend' },
  { label: 'NgRx', category: 'Frontend' },
  { label: 'Ionic', category: 'Frontend' },
  { label: 'React', category: 'Frontend' },
  { label: 'Next.js', category: 'Frontend' },
  { label: 'React Native', category: 'Frontend' },
  { label: 'Node.js', category: 'Backend' },
  { label: 'Express.js', category: 'Backend' },
  { label: '.NET', category: 'Backend' },
  { label: 'Firebase', category: 'Cloud' },
  { label: 'GCP', category: 'Cloud' },
  { label: 'Azure', category: 'Cloud' },
  { label: 'Cloud Functions', category: 'Cloud' },
  { label: 'BigQuery', category: 'Cloud' },
  { label: 'Firestore', category: 'Database' },
  { label: 'MongoDB', category: 'Database' },
  { label: 'MySQL', category: 'Database' },
  { label: 'Dataverse', category: 'Database' },
  { label: 'NgRx Store', category: 'State' },
  { label: 'Redux', category: 'State' },
  { label: 'Docker', category: 'Tooling' },
  { label: 'GitHub Copilot', category: 'Tooling' },
  { label: 'Claude', category: 'Tooling' },
];

export const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Cloud', 'Database', 'State', 'Tooling'];

// ─── Experience ───────────────────────────────────────────────────────────────
export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Senior Software Engineer & Team Lead',
    company: 'ImpleVista',
    period: '2021 – Present',
    location: 'Dhaka, Bangladesh',
    highlights: [
      '60% improvement in delivery efficiency — led and mentored a 10+ engineer cross-functional squad, owning Scrum ceremonies, code review standards, and 1:1 cadence.',
      'Architected and shipped BOG PRO, an enterprise audit & risk management platform for Holcim — deployed across 4+ countries to thousands of field auditors and office users.',
      'Defined the frontend architecture standards (NgRx/RxJS patterns, component design, developer tooling) adopted across the entire engineering team.',
      'Engineered a serverless backend on Firebase Cloud Functions + GCP API Gateway — enterprise-grade security, reliability, and globally distributed concurrent users.',
      'Built multi-tenant architecture supporting isolated, secure environments per client organization within a single platform instance.',
      'Owned the full release lifecycle: Dev → QA → Test → Production. Established deployment pipelines that cut release downtime and raised on-time delivery.',
      'Shaped requirements upstream — partnered with product and design to challenge under-specified work before it reached engineering.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Illuminance Solutions',
    type: 'Contract',
    period: '2024 – 2025',
    location: 'Perth, Australia (Remote)',
    highlights: [
      'Delivered AvantCare platform enhancements for 50+ Australian care providers — streamlining compliance workflows and operational efficiency.',
      'Built new platform modules on C#, Power Apps, Dynamics 365, Azure Functions, Cloud Flows, and Business Process Flows.',
      'Maintained continuous testing and iterative deployments across a high-stakes care environment where reliability is non-negotiable.',
    ],
  },
];

// ─── Projects — Tier 1 / 2 / 3 Hierarchy ─────────────────────────────────────
// Tier 1: Flagship — full-width hero card, dominates the section
// Tier 2: Secondary — two-column, proportional weight
// Tier 3: Research/compact — single horizontal row
export const PROJECTS: Project[] = [
  {
    name: 'BOG PRO',
    client: 'Holcim Limited',
    period: 'Jan 2022 – Present',
    tier: 1,
    stats: [
      { label: 'Countries', value: '4+' },
      { label: 'Users', value: '1000s' },
      { label: 'Runtime', value: '3+ yrs' },
      { label: 'Stack', value: '10+ tech' },
    ],
    description: `Enterprise-grade audit and risk management platform for one of the world's largest building materials companies. Used to conduct and track inventory and site audits across multiple countries — improving compliance, operational visibility, and standardization at scale. Built as a cross-platform product from day one: same codebase, web and native mobile.`,
    highlights: [
      'Cross-platform Angular + Ionic app — field auditors work fully offline in remote environments with automatic data sync on reconnect.',
      'Geospatial mapping engine: custom Google Maps integration with dynamic clustering, polygon-based zone management, and rendering optimized for 1,000–2,000 concurrent live markers.',
      'Serverless backend on Firebase Cloud Functions + GCP API Gateway — multi-tenant data isolation, real-time synchronization, and enterprise-grade access control.',
      'End-to-end notification pipeline: Firebase FCM for push, Google Calendar API for scheduling, Cloud Tasks for async jobs — all connected, all reliable.',
      'Built and led the team that built it — from architecture decisions to code review to production deployments.',
    ],
    tags: [
      'Angular',
      'Ionic',
      'NgRx',
      'RxJS',
      'Firebase',
      'GCP',
      'Google Maps',
      'Node.js',
      'TypeScript',
      'BigQuery',
    ],
    links: [],
  },
  {
    name: 'AvantCare',
    client: 'Illuminance Solutions',
    period: 'Jul 2024 – Jul 2025',
    tier: 2,
    description: `Technology platform for 50+ Australian care providers — handling compliance, workforce management, and client service delivery at scale. The complexity is in the domain: healthcare operations have strict regulatory requirements and zero tolerance for downtime.`,
    highlights: [
      'Delivered new compliance and resource-optimization modules across a live production platform.',
      'Leveraged Microsoft Power Apps, Dynamics 365, Azure Functions, Cloud Flow, and Business Process Flows.',
    ],
    tags: ['C#', 'Power Apps', 'Dynamics 365', 'Azure Functions', 'Cloud Flow'],
    links: [],
  },
  {
    name: 'IvCommerce',
    client: 'ImpleVista',
    period: 'Jan 2021 – Dec 2021',
    tier: 2,
    description: `Multi-tenant SaaS e-commerce storefront — configurable per client, with custom theming support, a RESTful API layer, and containerized deployment. My first full-stack product ownership.`,
    highlights: [
      'Built a multi-tenant architecture where each client gets isolated data and a fully customized storefront theme.',
      'RESTful API in Node.js/Express, containerized with Docker, backed by MongoDB.',
    ],
    tags: ['React', 'Next.js', 'Node.js', 'Express.js', 'Redux', 'Docker', 'MongoDB'],
    links: [],
  },
  {
    name: 'Traffic Congestion Control Using Genetic Algorithms',
    client: 'Published Research',
    period: '2021',
    tier: 3,
    description: `Undergraduate thesis and published paper: a microscopic traffic simulator that models road networks using genetic algorithm optimization — achieving 97.8–98.7% travel time efficiency in simulations.`,
    highlights: [],
    tags: ['Python', 'Machine Learning', 'Genetic Algorithm', 'SUMO', 'Research'],
    links: [],
  },
];

// ─── Education ────────────────────────────────────────────────────────────────
export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'Daffodil International University',
    period: '2017 – 2021',
    location: 'Dhaka, Bangladesh',
  },
];

// ─── Writing & Research ───────────────────────────────────────────────────────
export const WRITING: WritingItem[] = [
  {
    title: 'Optimizing Firebase with Region-Specific Firestore Instances',
    summary:
      'Lessons learned designing multi-region Firestore architectures that reduce latency and improve data locality for globally distributed users — without sacrificing consistency or dramatically increasing cost.',
    tags: ['Firebase', 'Firestore', 'GCP', 'Architecture'],
  },
  {
    title: 'Seamless Push Notifications Across Web and Native Mobile',
    summary:
      'How to unify push notifications across an Angular PWA and an Ionic native app using Firebase Cloud Messaging — including the edge cases nobody talks about: permission flows, silent updates, and platform-specific payload differences.',
    tags: ['Firebase', 'FCM', 'Angular', 'Ionic', 'Push Notifications'],
  },
  {
    title: 'Traffic Congestion Control Using Genetic Algorithms',
    summary:
      'Published undergraduate research: a microscopic traffic simulator modelling road networks with ML-driven genetic algorithm optimization. Achieved 97.8–98.7% travel time efficiency in simulations.',
    tags: ['Python', 'ML', 'Genetic Algorithm', 'SUMO', 'Research Paper'],
  },
];
