import { Project } from '../../types/portfolio';

/**
 * Verified project data.
 * - OrderGuard: taken from the repository README (source files could not be read directly).
 * - CivicShield: taken from the project description; repository review pending.
 * - ConcludeOne, FinSight AI, Lead Sniper, WorkHive: as previously verified.
 */
export const PROJECTS: ReadonlyArray<Project> = [
  {
    slug: 'conclude-one',
    title: 'Conclude One',
    subtitle: 'Enterprise Agentic Decision Intelligence Platform',
    kind: 'ai',
    summary:
      'An enterprise decision intelligence platform that uses multiple AI agents to process organizational knowledge and generate explainable next-best actions.',
    technologies: [
      'LangGraph',
      'LangChain',
      'ChromaDB',
      'Gemini',
      'OpenRouter',
      'Node.js',
      'Express.js',
      'React',
      'MongoDB',
      'Tailwind CSS',
    ],
    liveUrl: 'https://concludeone.onrender.com/',
    repoUrl: 'https://github.com/PranayAkuthota/ConcludeOne',
    image: '/assets/images/projects/conclude-one.jpg',
    imageAlt: 'Conclude One dashboard showing the LangGraph workflow with planner, meeting, CRM and RAG agents',
    caseStudy: true,
  },
  {
    slug: 'finsight-ai',
    title: 'FinSight AI',
    subtitle: 'LLM-Powered Financial Insights & Anomaly Detection Platform',
    kind: 'ai',
    summary:
      'A full-stack financial analysis dashboard. It processes uploaded statements, answers questions over them with retrieval-augmented generation and FAISS semantic search, and flags anomalous transactions with an Isolation Forest model.',
    technologies: ['FastAPI', 'PostgreSQL', 'FAISS', 'LangChain', 'Isolation Forest', 'React', 'Vite', 'Docker'],
    repoUrl: 'https://github.com/PranayAkuthota/FinSight',
    caseStudy: true,
  },
  {
    slug: 'lead-sniper',
    title: 'Lead Sniper',
    subtitle: 'AI-Powered Lead Discovery & Enrichment',
    kind: 'ai',
    summary:
      'An automation workflow that monitors GitHub activity to find potential leads, enriches developer profiles, drafts personalized outreach and delivers results through Discord.',
    technologies: ['n8n', 'JavaScript', 'Gemini 2.5 Flash', 'GitHub REST API', 'Discord Webhooks'],
    repoUrl: 'https://github.com/PranayAkuthota/yellow-ai/tree/main/assignment-1-lead-sniper',
    caseStudy: true,
  },
  {
    slug: 'workhive',
    title: 'WorkHive',
    subtitle: 'Multi-Tenant SaaS Project Management Platform',
    kind: 'backend',
    summary:
      'A multi-tenant project management platform with organization-level data isolation, role-based access control and JWT-based authentication.',
    technologies: ['Node.js', 'Express.js', 'React', 'MongoDB', 'MySQL', 'REST APIs', 'JWT', 'RBAC'],
    highlights: [
      'Designed 25+ REST APIs.',
      'Multi-tenant architecture with organization-level data isolation.',
      'JWT-based authentication and role-based access control.',
      'Workflow-driven backend services supporting concurrent project execution.',
      'Integrated MongoDB and MySQL.',
    ],
    liveUrl: 'https://work-hive-one.vercel.app/',
    repoUrl: 'https://github.com/PranayAkuthota/Workhive',
    image: '/assets/images/projects/workhive.jpg',
    imageAlt: 'WorkHive landing page describing a collaborative workspace for coding agents and teams',
    caseStudy: true,
  },
  {
    slug: 'orderguard',
    title: 'OrderGuard',
    subtitle: 'Order Lifecycle & Inventory Consistency Engine',
    kind: 'backend',
    summary:
      'An order lifecycle and inventory consistency system. It moves orders through a rule-based state machine and keeps stock accurate when many customers buy at the same time.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'React', 'Vite', 'Tailwind CSS', 'REST APIs'],
    highlights: [
      'Rule-based order state machine that enforces the order lifecycle.',
      'Atomic inventory updates to prevent overselling during simultaneous orders.',
      'Role-based access control for sellers and customers, using JWT.',
      '20+ RESTful APIs for products, orders, customers and authentication.',
      'Merchant dashboard for inventory, fulfilment and analytics.',
    ],
    liveUrl: 'https://order-guard-bice.vercel.app/',
    repoUrl: 'https://github.com/PranayAkuthota/OrderGuard',
    image: '/assets/images/projects/orderguard.jpg',
    imageAlt: 'OrderGuard landing page with the headline Orchestration and Consistency Engine',
    caseStudy: true,
  },
  {
    slug: 'civicshield',
    title: 'CivicShield',
    subtitle: 'Land Encroachment Complaint Management System',
    kind: 'backend',
    summary:
      'A complaint management platform that gives citizens a structured way to report land encroachment and track their complaints, and gives authorities a workflow to review, manage and coordinate them.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'HTML', 'CSS', 'REST APIs'],
    highlights: [
      'Complaint filing and tracking for citizens.',
      'Multi-user, role-based workflows for citizens and authorities.',
      'Authority review and coordination of complaints.',
      'Complaint lifecycle management.',
      '15+ REST API endpoints for filing, tracking and authority review.',
    ],
    liveUrl: 'https://civic-shield-8l2p.vercel.app/',
    repoUrl: 'https://github.com/PranayAkuthota/Civic-Shield',
    image: '/assets/images/projects/civicshield.jpg',
    imageAlt: 'Civic Shield landing page with the headline Protecting Our Civic Assets, Together',
    caseStudy: true,
  },
];
