export type Profile = {
  name: string;
  role: string;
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
  role: 'Web Developer',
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
    'Cloudflare Workers',
    'CI/CD',
  ],
  experience: [
    {
      company: 'Overkiz (Somfy Group)',
      role: 'Typescript/Angular/NodeJS Senior Developer',
      period: '2026 - Present',
      highlights: [
        'Built and maintained production web applications.',
        'Worked across frontend, backend, and deployment workflows.',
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
