import { CaseStudy, FlowDiagramData } from '../../types/portfolio';

/** Schematic diagrams. Labels are simplified; they are not exact production graphs. */

export const CONCLUDE_ONE_FLOW: FlowDiagramData = {
  title: 'Conclude One data flow',
  caption:
    'Simplified from the public description. Each stage of the workflow runs in a fixed order, and a person approves the brief before it is used.',
  width: 760,
  height: 230,
  nodes: [
    { id: 'in', label: 'Inputs', sub: 'Transcripts, CRM, email', x: 0, y: 50, tone: 'data' },
    { id: 'retr', label: 'ChromaDB', sub: 'Vector retrieval', x: 157, y: 50 },
    { id: 'planner', label: 'Planner', sub: 'Routes the workflow', x: 314, y: 50, tone: 'primary' },
    { id: 'spec', label: 'Specialists', sub: 'Next action, risk', x: 471, y: 50 },
    { id: 'expl', label: 'Explainability', sub: 'Reasoning trail', x: 628, y: 50 },
    { id: 'gate', label: 'Human approval', sub: 'Final sign-off', x: 628, y: 150, tone: 'gate' },
  ],
  edges: [
    { from: 'in', to: 'retr' },
    { from: 'retr', to: 'planner' },
    { from: 'planner', to: 'spec' },
    { from: 'spec', to: 'expl' },
    { from: 'expl', to: 'gate' },
  ],
};

export const FINSIGHT_FLOW: FlowDiagramData = {
  title: 'FinSight AI pipeline',
  caption:
    'Simplified from the project README. Statements feed two paths: a retrieval path for questions and an unsupervised path for anomalies.',
  width: 760,
  height: 240,
  nodes: [
    { id: 'csv', label: 'CSV uploads', sub: 'Financial statements', x: 0, y: 30, tone: 'data' },
    { id: 'emb', label: 'Embeddings', sub: 'all-MiniLM-L6-v2', x: 157, y: 30 },
    { id: 'faiss', label: 'FAISS', sub: 'Semantic index', x: 314, y: 30 },
    { id: 'rag', label: 'LangChain RAG', sub: 'Context-based answers', x: 471, y: 30 },
    { id: 'llm', label: 'LLM answer', sub: 'OpenAI or Gemini', x: 628, y: 30, tone: 'primary' },
    { id: 'pg', label: 'PostgreSQL', sub: 'Transaction records', x: 0, y: 150 },
    { id: 'iso', label: 'Isolation Forest', sub: 'Anomaly scores', x: 157, y: 150 },
    { id: 'flag', label: 'Flagged', sub: 'Unusual transactions', x: 314, y: 150, tone: 'gate' },
  ],
  edges: [
    { from: 'csv', to: 'emb' },
    { from: 'emb', to: 'faiss' },
    { from: 'faiss', to: 'rag' },
    { from: 'rag', to: 'llm' },
    { from: 'csv', to: 'pg' },
    { from: 'pg', to: 'iso' },
    { from: 'iso', to: 'flag' },
  ],
};

export const EVALUATION_FLOW: FlowDiagramData = {
  title: 'AI agent evaluation workflow',
  caption:
    'The evaluation workflow as I work with it in my Ambiguity Labs role. Confidential tasks and results are not shown.',
  width: 760,
  height: 300,
  nodes: [
    { id: 'scenario', label: 'Evaluation scenario', sub: 'Multi-step scenarios', x: 0, y: 40, w: 150 },
    { id: 'exec', label: 'Agent execution', sub: 'Terminal workflows', x: 305, y: 40, w: 150 },
    { id: 'collect', label: 'Output collection', sub: 'Agent outputs', x: 610, y: 40, w: 150 },
    { id: 'analysis', label: 'Performance analysis', sub: 'Performance review', x: 610, y: 180, w: 150 },
    { id: 'failure', label: 'Failure identification', sub: 'Recurring patterns', x: 305, y: 180, w: 150, tone: 'primary' },
    { id: 'refine', label: 'Benchmark refinement', sub: 'Reliability and robustness', x: 0, y: 180, w: 150 },
  ],
  edges: [
    { from: 'scenario', to: 'exec' },
    { from: 'exec', to: 'collect' },
    { from: 'collect', to: 'analysis' },
    { from: 'analysis', to: 'failure' },
    { from: 'failure', to: 'refine' },
  ],
};


export const ORDERGUARD_FLOW: FlowDiagramData = {
  title: 'OrderGuard order state machine',
  caption:
    'The order lifecycle as documented in the repository: PENDING, PROCESSING, SHIPPED and DELIVERED, with CANCELLED as a terminal state. Transitions are enforced by rules rather than free status updates.',
  width: 760,
  height: 230,
  nodes: [
    { id: 'pending', label: 'PENDING', sub: 'Received', x: 0, y: 50, tone: 'data' },
    { id: 'processing', label: 'PROCESSING', sub: 'Being fulfilled', x: 157, y: 50, tone: 'primary' },
    { id: 'shipped', label: 'SHIPPED', sub: 'Dispatched', x: 314, y: 50 },
    { id: 'delivered', label: 'DELIVERED', sub: 'Completed', x: 471, y: 50 },
    { id: 'cancelled', label: 'CANCELLED', sub: 'Terminal state', x: 157, y: 150, tone: 'gate' },
  ],
  edges: [
    { from: 'pending', to: 'processing' },
    { from: 'processing', to: 'shipped' },
    { from: 'shipped', to: 'delivered' },
  ],
};

export const CIVICSHIELD_FLOW: FlowDiagramData = {
  title: 'CivicShield complaint workflow',
  caption:
    'Simplified from the project description. It shows the citizen-to-authority path and the status the citizen can follow. Exact status names are to be confirmed against the source.',
  width: 760,
  height: 230,
  nodes: [
    { id: 'file', label: 'Citizen files', sub: 'Encroachment complaint', x: 0, y: 50, tone: 'data' },
    { id: 'record', label: 'Complaint record', sub: 'Stored through the API', x: 157, y: 50 },
    { id: 'review', label: 'Authority review', sub: 'Reviews and manages', x: 314, y: 50, tone: 'primary' },
    { id: 'coord', label: 'Coordination', sub: 'Authority action', x: 471, y: 50 },
    { id: 'track', label: 'Citizen tracks', sub: 'Status visible', x: 628, y: 50, tone: 'gate' },
  ],
  edges: [
    { from: 'file', to: 'record' },
    { from: 'record', to: 'review' },
    { from: 'review', to: 'coord' },
    { from: 'coord', to: 'track' },
  ],
};

export const WORKHIVE_FLOW: FlowDiagramData = {
  title: 'WorkHive request path',
  caption:
    'Simplified from the project description. Each request is authenticated, checked against the role, then scoped to its organization before it reaches the data services.',
  width: 760,
  height: 230,
  nodes: [
    { id: 'req', label: 'API request', sub: 'Client call', x: 0, y: 50, tone: 'data' },
    { id: 'jwt', label: 'JWT auth', sub: 'Identity verified', x: 157, y: 50 },
    { id: 'rbac', label: 'RBAC', sub: 'Role permissions', x: 314, y: 50, tone: 'primary' },
    { id: 'org', label: 'Organization scope', sub: 'Isolated data', x: 471, y: 50 },
    { id: 'data', label: 'Data services', sub: 'MongoDB and MySQL', x: 628, y: 50 },
  ],
  edges: [
    { from: 'req', to: 'jwt' },
    { from: 'jwt', to: 'rbac' },
    { from: 'rbac', to: 'org' },
    { from: 'org', to: 'data' },
  ],
};

export const LEADSNIPER_FLOW: FlowDiagramData = {
  title: 'Lead Sniper workflow',
  caption:
    'Simplified from the project description. Retry and rate-limit handling apply to the external API calls throughout the workflow.',
  width: 760,
  height: 230,
  nodes: [
    { id: 'gh', label: 'GitHub activity', sub: 'Monitored events', x: 0, y: 50, tone: 'data' },
    { id: 'base', label: 'Baseline and filters', sub: 'Qualifies leads', x: 157, y: 50, tone: 'primary' },
    { id: 'enrich', label: 'Profile enrichment', sub: 'Developer context', x: 314, y: 50 },
    { id: 'draft', label: 'Outreach draft', sub: 'Gemini 2.5 Flash', x: 471, y: 50 },
    { id: 'discord', label: 'Discord delivery', sub: 'Webhook', x: 628, y: 50 },
    { id: 'retry', label: 'Retry and limits', sub: 'Fail-safe handling', x: 314, y: 150, tone: 'gate' },
  ],
  edges: [
    { from: 'gh', to: 'base' },
    { from: 'base', to: 'enrich' },
    { from: 'enrich', to: 'draft' },
    { from: 'draft', to: 'discord' },
  ],
};

export const CASE_STUDIES: ReadonlyArray<CaseStudy> = [
  {
    slug: 'workhive',
    problem:
      'Teams working across several organizations need project and task management where each organization’s data stays separate, and where access depends on the role a person holds. WorkHive is a multi-tenant platform built around that requirement.',
    approach: [
      'Multi-tenant architecture with organization-level data isolation.',
      'JWT-based authentication for every API call.',
      'Role-based access control that decides what each user can do.',
      'Workflow-driven backend services that support concurrent project execution.',
      'Integration with both MongoDB and MySQL.',
      '25+ REST APIs covering the platform’s features.',
    ],
    decisions: [
      {
        title: 'Organization-level isolation',
        body: 'Data is scoped to the organization it belongs to, so one organization’s projects are not visible to another.',
      },
      {
        title: 'Authentication separated from authorization',
        body: 'JWT establishes who the user is, and role-based access control decides what that user may do.',
      },
      {
        title: 'Two databases in one backend',
        body: 'MongoDB and MySQL are both integrated, so the backend services work with more than one data store.',
      },
    ],
    outcomes: [
      'Live deployment available for review.',
      '25+ REST APIs designed for the platform.',
    ],
    diagram: WORKHIVE_FLOW,
  },
  {
    slug: 'lead-sniper',
    problem:
      'Finding developers who may need a product means watching a large amount of public activity and filtering it by hand. Lead Sniper automates that work: it monitors GitHub activity, identifies and qualifies potential leads, enriches their profiles, drafts personalized outreach and delivers the results to Discord.',
    approach: [
      'GitHub activity monitoring through the GitHub REST API.',
      'Baseline detection and qualification filters to identify potential leads.',
      'Developer profile enrichment before outreach.',
      'AI-generated personalized outreach drafts using Gemini 2.5 Flash.',
      'Discord delivery through webhooks.',
      'API rate-limit handling, retry logic and fail-safe execution.',
    ],
    decisions: [
      {
        title: 'Baseline before qualification',
        body: 'Activity is compared against a baseline, so routine activity is not treated as a lead.',
      },
      {
        title: 'Fail-safe execution',
        body: 'Retry logic and rate-limit handling keep a transient API failure from stopping the whole workflow.',
      },
      {
        title: 'Results where the team works',
        body: 'Output goes to Discord through a webhook, so the people acting on leads receive them in their existing channel.',
      },
    ],
    outcomes: [
      'Runs as an end-to-end workflow from activity monitoring to Discord delivery.',
    ],
    diagram: LEADSNIPER_FLOW,
  },
  {
    slug: 'orderguard',
    problem:
      'When several customers try to buy the last unit of an item at the same moment, a stock check followed by a separate update can approve more orders than the stock allows. OrderGuard treats inventory as a consistency problem: stock is updated atomically, and each order moves through a rule-based lifecycle rather than arbitrary status changes.',
    approach: [
      'Rule-based order state machine: PENDING, PROCESSING, SHIPPED and DELIVERED, with CANCELLED as a terminal state.',
      'Atomic inventory updates, so simultaneous orders cannot oversell the same stock.',
      'Express controllers, routes, models and services separated in an MVC-style structure, with the rule logic kept in a services layer.',
      'JWT authentication with role-based access control for sellers and customers.',
      'MongoDB persistence through Mongoose models.',
      '20+ RESTful endpoints for products, orders, customers and authentication.',
    ],
    decisions: [
      {
        title: 'An explicit state machine',
        body: 'Stage changes follow declared rules, so an order is not moved to an arbitrary status. The lifecycle is enforced in one place rather than scattered across route handlers.',
      },
      {
        title: 'Atomic stock updates',
        body: 'Stock is changed through atomic database operations. This is the mechanism for preventing overselling when many orders arrive together.',
      },
      {
        title: 'A services layer for rules',
        body: 'Rule enforcement lives in a dedicated services layer, so controllers stay thin and the lifecycle logic can be read and tested on its own.',
      },
    ],
    outcomes: [
      'Live demo available, with the merchant dashboard and API.',
      'A structured surface of 20+ RESTful endpoints.',
    ],
    diagram: ORDERGUARD_FLOW,
  },
  {
    slug: 'civicshield',
    problem:
      'Land encroachment complaints need a clear path from the citizen who reports them to the authority who acts on them. CivicShield gives citizens a structured way to file a complaint and follow it, and gives authorities one workflow to review, manage and coordinate the complaint.',
    approach: [
      'Complaint filing: citizens submit land encroachment complaints through the web application.',
      'Status tracking: citizens follow the progress of their own complaints after submission.',
      'Authority review: authorities review, manage and coordinate complaints.',
      'Multi-user, role-based workflows, so citizen and authority actions stay separate.',
      'A complaint lifecycle, so both sides work from the same record.',
      '15+ REST API endpoints for filing, tracking and authority review.',
    ],
    decisions: [
      {
        title: 'Separate citizen and authority workflows',
        body: 'Citizens file and track complaints, while authorities review and coordinate them. Keeping these workflows distinct stops one role from doing the other’s work.',
      },
      {
        title: 'One complaint lifecycle',
        body: 'Each complaint moves through a lifecycle that both the citizen and the authority can see, so status is shared rather than reported separately.',
      },
      {
        title: 'API-first backend',
        body: 'Filing, tracking and review are exposed as REST endpoints on an Express and Node.js backend, with MongoDB for storage.',
      },
    ],
    outcomes: [
      'Live demo available for review.',
      '15+ REST API endpoints across filing, tracking and authority review.',
    ],
    diagram: CIVICSHIELD_FLOW,
  },
  {
    slug: 'conclude-one',
    problem:
      'Customer meetings, CRM records and emails hold the context that decisions depend on, but it is scattered across tools and rarely brought together before a decision is made. Conclude One uses several AI agents to combine that organizational knowledge and suggest next-best actions that a person can understand and approve.',
    approach: [
      'Multi-agent orchestration with LangGraph, with LangChain integration.',
      'Retrieval-Augmented Generation over meeting transcripts, CRM records, emails and organizational knowledge.',
      'ChromaDB vector retrieval to find relevant context.',
      'Specialist agents for planning, knowledge, recommendations, risk and explainability.',
      'Human-in-the-loop approval before recommendations are acted on.',
      'Provider abstraction for LLM access.',
    ],
    decisions: [
      {
        title: 'Deterministic orchestration',
        body: 'The workflow follows a fixed LangGraph structure, so each run moves through the same stages in the same order.',
      },
      {
        title: 'Fewer LLM calls',
        body: 'The workflow was reduced from 6–8 LLM inference calls to 2 per workflow.',
      },
      {
        title: 'Explainable output',
        body: 'A dedicated explainability agent produces the reasoning behind each recommendation.',
      },
      {
        title: 'Human approval',
        body: 'Recommendations pass through an approval step, so the system supports decisions rather than making them.',
      },
    ],
    outcomes: [
      'LLM inference calls per workflow reduced from 6–8 to 2.',
      'Live deployment available for review.',
    ],
    diagram: CONCLUDE_ONE_FLOW,
    agentRoles: {
      caption:
        'A simplified view of the agent roles: a planner routes work to specialist agents for knowledge, next-best actions, risk and explainability, and a person approves the final brief. It illustrates the roles, not the exact production graph.',
    },
  },
  {
    slug: 'finsight-ai',
    problem:
      'Financial statements contain a lot of detail that is hard to query directly, and unusual transactions can go unnoticed in large volumes of data. FinSight AI combines question answering over the statements with an unsupervised check for unusual transactions.',
    approach: [
      'Financial CSV statements are uploaded, parsed and stored in PostgreSQL.',
      'Text is embedded locally with all-MiniLM-L6-v2 and indexed in FAISS for semantic search.',
      'LangChain builds the context for each question from retrieved records, and the LLM answers from that context.',
      'An Isolation Forest model is trained on transaction amount, daily frequency and metadata to score anomalies.',
      'The full pipeline starts with a single Docker Compose command.',
    ],
    decisions: [
      {
        title: 'Local embeddings',
        body: 'Embeddings are generated locally, so retrieval does not depend on an external embedding service.',
      },
      {
        title: 'Mock LLM fallback',
        body: 'Without an API key, a mock LLM client handles requests, so the application can be run and demonstrated without credentials.',
      },
      {
        title: 'Unsupervised anomaly detection',
        body: 'Isolation Forest does not need labelled fraud examples. The model is retrained as new statements are uploaded.',
      },
      {
        title: 'Seeded demo data',
        body: 'On first start, the database is seeded with 1,000 realistic transactions, including pre-seeded anomalies, so the application can be explored immediately.',
      },
    ],
    outcomes: [
      'Runs end to end with a single Docker Compose command.',
      'Exposes API documentation through FastAPI.',
    ],
    diagram: FINSIGHT_FLOW,
  },
];
