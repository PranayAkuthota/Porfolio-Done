export type ProjectKind = 'ai' | 'backend';

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  kind: ProjectKind;
  summary: string;
  technologies: ReadonlyArray<string>;
  highlights?: ReadonlyArray<string>;
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
  imageAlt?: string;
  caseStudy?: boolean;
  /** Set when the description is awaiting repository review. */
  pendingReview?: boolean;
}

export interface FlowNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  tone?: 'default' | 'primary' | 'data' | 'gate';
}

export interface FlowEdge {
  from: string;
  to: string;
}

export interface FlowDiagramData {
  title: string;
  caption: string;
  width: number;
  height: number;
  nodes: ReadonlyArray<FlowNode>;
  edges: ReadonlyArray<FlowEdge>;
}

export interface CaseStudy {
  slug: string;
  problem: string;
  approach: ReadonlyArray<string>;
  decisions: ReadonlyArray<{ title: string; body: string }>;
  outcomes: ReadonlyArray<string>;
  diagram: FlowDiagramData;
  /** Supporting agent-roles illustration with its caption. */
  agentRoles?: { caption: string };
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  formerName?: string;
  period: string;
  focus: string;
  /** One paragraph on the nature of the work. */
  overview: string;
  /** Contributions shown as separate blocks, not bullets. */
  contributions: ReadonlyArray<{ title: string; text: string }>;
  /** Verified metrics shown as large figures. */
  metrics?: ReadonlyArray<{ value: string; label: string }>;
  tags: ReadonlyArray<string>;
  featured?: boolean;
}

export interface ResearchPaper {
  slug: string;
  title: string;
  category: string;
  overview: string;
  problem: string;
  methodology: ReadonlyArray<string>;
  algorithms: ReadonlyArray<string>;
  experimentalSetup: ReadonlyArray<string>;
  results: ReadonlyArray<string>;
  findings: ReadonlyArray<string>;
  topics: ReadonlyArray<string>;
  readUrl: string;
}

export interface SkillGroup {
  title: string;
  items: ReadonlyArray<string>;
  featured?: boolean;
}

export interface Achievement {
  title: string;
  detail: string;
  category: 'Machine learning' | 'Competitive programming' | 'Hackathon' | 'Education' | 'Academic';
  figure?: string;
  featured?: boolean;
}
