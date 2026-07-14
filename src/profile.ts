export type Profile = {
  name: string;
  role: string;
  tagline: string;
  location: string;
  summary: string;
  links: Array<{
    label: string;
    href: string;
  }>;
  skills: string[];
  experience: Array<{
    company: string;
    role: string;
    period: string;
    highlights: string[];
  }>;
  projects: Array<{
    name: string;
    description: string;
    href?: string;
  }>;
};

export const profile = {
  name: 'Alexandre RAHER',
  role: 'Senior Full-Stack Developer',
  tagline: 'Founder of Lexra',
  location: 'France',
  summary:
    'Eight years of web development experience, now building and shipping complete products end to end.',
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/Jausseau',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/alexandre-raher',
    },
  ],
  skills: [
    'TypeScript',
    'React',
    'Angular',
    'Solid',
    'Hono',
    'NodeJS',
    'C#',
    '.NET Core',
    'PostgreSQL',
    'Cloudflare Workers',
    'CI/CD',
  ],
  experience: [
    {
      company: 'Overkiz (Somfy Group)',
      role: 'Full Stack Senior Developer',
      period: 'Feb 2026 - Present',
      highlights: [
        'Built and maintained production web applications.',
        'Worked across frontend, backend, and deployment workflows.',
      ],
    },
    {
      company: 'E.Leclerc (via Lexra)',
      role: 'Back-End Technical Lead',
      period: 'Jul 2023 - Feb 2026',
      highlights: [
        'Led the migration of SEM, a mission-critical product-data exchange platform, from Node.js/MongoDB to C#/.NET Core and PostgreSQL, cutting query times from 15+ minutes to 15-30 seconds.',
        'Defined the architecture, approved every code review, and fully automated the GitLab CI/CD pipelines for a small cross-functional team.',
        'Built Hangfire batch jobs, RESTful APIs, and large-scale data workflows (SQL, SFTP, Google Cloud Storage) monitored with Datadog and Kibana.',
      ],
    },
    {
      company: 'Edflex',
      role: 'Front-End Developer',
      period: 'Dec 2021 - Apr 2023',
      highlights: [
        'Delivered major user-facing features and migrated a large JavaScript codebase to TypeScript and React-Query with drastic performance gains.',
        'Created and maintained the company UI component library, covered with Storybook, React Testing Library, and Cypress.',
        'Introduced OpenAPI-generated TypeScript contracts between back end and front end.',
      ],
    },
    {
      company: 'Nickel',
      role: 'Full Stack Developer',
      period: 'Oct 2019 - Nov 2021',
      highlights: [
        'Front-end technical referent on the fraud back office; migrated it from JavaScript/Redux-Saga to TypeScript/React-Query with unit and integration test coverage.',
        'Maintained the company front-end libraries, reviewed code, built proofs of concept, and trained new developers.',
        'Kept the legacy C#/ASP.NET back office alive while porting its features to React.',
      ],
    },
    {
      company: 'ARKETEAM',
      role: 'Full Stack Developer',
      period: 'Jan 2018 - Sep 2019',
      highlights: [
        'Maintained and evolved HRIS and finance intranet applications (AngularJS, C#, ASP.NET) with backend, frontend, and SQL performance optimization.',
        'Built a recruitment site end to end: API, architecture, and design (Angular 6, Node.js, .NET Core).',
      ],
    },
  ],
  projects: [
    {
      name: 'CV Website',
      description:
        'This site: a Solid frontend and Hono API on Cloudflare, shipped end to end through its own CI/CD pipeline.',
      href: 'https://github.com/Jausseau/cv-web',
    },
    {
      name: 'platform-ci',
      description:
        'Reusable GitHub Actions workflows shared across projects: a Node quality gate and guarded Cloudflare deployments.',
      href: 'https://github.com/Jausseau/platform-ci',
    },
  ],
} satisfies Profile;
