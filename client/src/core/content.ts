/**
 * Verified copy and profile data. Edit wording here, not in templates.
 * Only facts from the brief or from verified sources appear in this file.
 */
export const PROFILE = {
  name: 'Pranay Kumar Akuthota',
  displayName: 'Pranay Kumar Akuthota',
  role: 'AI Engineer',
  headline: 'Building intelligent systems that solve real problems.',
  intro:
    "I'm a Computer Science student at IIIT Nagpur exploring the intersection of AI, machine learning and software engineering. I build intelligent applications, experiment with agentic systems and work on practical AI solutions.",
  academic: 'IIIT Nagpur, Computer Science and Engineering, class of 2027',
  email: 'akuthotapranaykumar@gmail.com',
  github: 'https://github.com/PranayAkuthota',
  linkedin: 'https://www.linkedin.com/in/pranay-kumar-akuthota/',
  portraitAlt: 'Portrait of Pranay Kumar Akuthota wearing glasses',
} as const;

export const NAV_ITEMS: ReadonlyArray<{ id: string; label: string }> = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS: ReadonlyArray<string> = [
  "I'm a Computer Science student at IIIT Nagpur, expected to graduate in 2027. I'm most interested in the step between a promising model and a system people can rely on, and much of my work is about closing that gap.",
  'Much of my work is in agentic and generative AI: LLM-powered applications, retrieval pipelines built on Retrieval-Augmented Generation, and multi-agent workflows orchestrated with LangGraph. AI features only become useful once they have dependable APIs, data storage, authentication and an interface people can use, so I also build the backend and full-stack software around them.',
  'As an SDE intern at Ambiguity Labs, I design benchmark tasks that test how AI agents reason, write code, plan, debug and use tools, and I study where they fail. I care about evaluations that are reliable and robust, not just impressive in a demo.',
  'Research is a parallel strand. I have two papers: one on predicting railcar wheel-set failures from noisy sensor data, and one on fair, efficient budget allocation for participatory budgeting.',
];

export const FOCUS_AREAS: ReadonlyArray<string> = [
  'Agentic AI',
  'Generative AI',
  'Retrieval-Augmented Generation',
  'Machine learning',
  'AI evaluation',
  'Technical research',
  'Full-stack development',
  'Backend engineering',
];
