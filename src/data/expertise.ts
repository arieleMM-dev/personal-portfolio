export const columns = [
  {
    key: 'expertise.col1',
    example: 'helpdesk' as const,
    techs: ['TypeScript', 'Node.js', 'Express', 'WebSockets'],
  },
  {
    key: 'expertise.col2',
    example: 'jirah' as const,
    techs: ['PostgreSQL', 'Prisma ORM', 'MongoDB', 'Redis'],
  },
  {
    key: 'expertise.col3',
    example: 'pos' as const,
    techs: ['Vitest', 'Supertest', 'k6', 'Docker', 'Docker Compose', 'GitHub Actions', 'Linux'],
  },
] as const;
