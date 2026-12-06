import { ExperienceEntry } from '../../types/portfolio';

/**
 * Verified details from the project brief. Metrics are the figures stated
 * there and are not extended with estimates.
 */
export const EXPERIENCE: ReadonlyArray<ExperienceEntry> = [
  {
    id: 'ambiguity-labs',
    role: 'SDE Intern',
    organization: 'Ambiguity Labs',
    period: 'July 2026 – Present',
    focus: 'AI systems evaluation and benchmark development',
    overview:
      'My work sits where software engineering meets AI evaluation. I write the tasks that frontier agents must solve, then study how they behave when they fall short, so the benchmarks measure what they are meant to measure.',
    contributions: [
      {
        title: 'AI benchmark development',
        text: 'Designed and authored benchmark tasks that evaluate frontier AI agents, including complex, multi-step scenarios.',
      },
      {
        title: 'Agent evaluation',
        text: 'Assessed reasoning, coding, planning, debugging and tool-use capabilities across agent runs.',
      },
      {
        title: 'Terminal-based workflows',
        text: 'Created realistic terminal-based software engineering workflows for agents to complete.',
      },
      {
        title: 'Failure analysis',
        text: 'Analyzed agent outputs and identified recurring failure patterns.',
      },
      {
        title: 'Benchmark reliability',
        text: 'Refined benchmark quality to improve evaluation reliability and robustness.',
      },
    ],
    tags: ['AI evaluation', 'Benchmark design', 'Agent evaluation', 'Terminal workflows', 'Failure analysis'],
    featured: true,
  },
  {
    id: 'kapi-technologies',
    role: 'Backend Developer Intern',
    organization: 'KAPI Technologies',
    formerName: 'RFCHH Software Pvt Ltd',
    period: 'June 2025 – August 2025',
    focus: 'Backend systems for e-commerce workflows',
    overview:
      'I built backend systems that simulate real-world e-commerce workflows, with payments, throughput and database performance as the main concerns.',
    contributions: [
      {
        title: 'Commerce workflows',
        text: 'Designed backend systems that simulate real-world e-commerce workflows.',
      },
      {
        title: 'Payments',
        text: 'Integrated UPI, card and wallet payment gateways.',
      },
      {
        title: 'Database performance',
        text: 'Optimized MongoDB and MySQL schemas to reduce latency.',
      },
      {
        title: 'Reliability',
        text: 'Developed reliable backend workflows.',
      },
    ],
    metrics: [
      { value: '5K+', label: 'concurrent user requests supported' },
      { value: '25%', label: 'improvement in backend response time' },
      { value: '20%', label: 'reduction in database latency' },
    ],
    tags: ['Backend', 'Payments', 'MongoDB', 'MySQL'],
  },
];
