import { SkillGroup } from '../../types/portfolio';

/** Grouped from the project brief. No skill-level bars. */
export const EXPERTISE: ReadonlyArray<SkillGroup> = [
  {
    title: 'AI & Generative AI',
    items: ['Large Language Models', 'Agentic AI', 'Retrieval-Augmented Generation', 'Prompt Engineering', 'Gemini API', 'OpenRouter'],
  },
  { title: 'Agent frameworks', items: ['LangGraph', 'LangChain'] },
  { title: 'Retrieval & vector databases', items: ['ChromaDB', 'FAISS', 'Embeddings', 'Vector Databases'] },
  { title: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'NumPy', 'Pandas', 'OpenCV'] },
  { title: 'AI evaluation', items: ['Agent Benchmarking', 'Reasoning Evaluation', 'Tool-use Evaluation', 'Failure Analysis'] },
  { title: 'Backend', items: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'] },
  { title: 'Infrastructure', items: ['Docker', 'AWS', 'Git', 'CI/CD'] },
  { title: 'Programming languages', items: ['Python', 'JavaScript', 'C++', 'C'] },
];

/** Stack groups for the full-stack section, grouped as in the project brief. */
export const FULL_STACK_GROUPS: ReadonlyArray<SkillGroup> = [
  { title: 'MEAN stack', items: ['MongoDB', 'Express.js', 'Angular', 'Node.js'] },
  { title: 'MERN stack', items: ['MongoDB', 'Express.js', 'React', 'Node.js'] },
  { title: 'Frontend', items: ['Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'JWT authentication'] },
  { title: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'] },
  { title: 'Engineering', items: ['Docker', 'Git', 'GitHub', 'AWS', 'CI/CD', 'System Design'] },
];

/**
 * Stack groups for the AI projects, derived from their technology lists.
 * Each item appears in at least one AI project's description.
 */
export const AI_STACK_GROUPS: ReadonlyArray<SkillGroup> = [
  { title: 'Agents & orchestration', items: ['LangGraph', 'LangChain'] },
  { title: 'LLM providers', items: ['Gemini', 'Gemini 2.5 Flash', 'OpenRouter', 'OpenAI or Gemini'] },
  { title: 'Retrieval', items: ['ChromaDB', 'FAISS', 'Embeddings (all-MiniLM-L6-v2)'] },
  { title: 'Machine learning', items: ['Isolation Forest'] },
  { title: 'AI application backends', items: ['FastAPI', 'Node.js', 'Express.js', 'PostgreSQL'] },
  { title: 'Automation', items: ['n8n', 'GitHub REST API', 'Discord Webhooks'] },
];
