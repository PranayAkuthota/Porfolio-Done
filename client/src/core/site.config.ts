/**
 * Central place for asset paths and API configuration.
 * Replace files in src/assets without changing component code.
 * Paths are relative to the Angular public root.
 */
export const ASSETS = {
  portrait: '/assets/images/pranay-profile.jpg',
  resumeAi: '/assets/documents/resume-ai.pdf',
  resumeGeneral: '/assets/documents/resume-general.pdf',
  researchPaper1: '/assets/documents/research/signal-to-safety.pdf',
  researchPaper2: '/assets/documents/research/hybrid-mes-knapsack.pdf',
} as const;

/**
 * Relative base path. In development, `ng serve` proxies /api to the Express
 * server (see proxy.conf.json). In production, vercel.json rewrites /api to the
 * deployed API, so the browser never talks to a cross-origin host directly.
 */
export const API_BASE_URL = '/api';
