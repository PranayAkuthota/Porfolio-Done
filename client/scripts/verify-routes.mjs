// Server-renders each route and checks that navigation targets exist.
// This does not replace browser testing; it catches broken links, missing
// section ids, unresolved class names and render errors.
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
});

const { default: App } = await server.ssrLoadModule('/src/App.tsx');
const { PROJECTS } = await server.ssrLoadModule('/src/core/data/projects.ts');
const { RESEARCH } = await server.ssrLoadModule('/src/core/data/research.ts');
const { NAV_ITEMS } = await server.ssrLoadModule('/src/core/content.ts');
const { CASE_STUDIES } = await server.ssrLoadModule('/src/core/data/flows.ts');
const { existsSync } = await import('node:fs');
const { join } = await import('node:path');
for (const project of PROJECTS) {
  if (project.image && !existsSync(join(process.cwd(), 'public', project.image))) {
    console.error(`FAIL  missing project image: public${project.image}`);
    process.exitCode = 1;
  }
}

const routes = [
  '/',
  ...PROJECTS.map((p) => `/projects/${p.slug}`),
  ...RESEARCH.map((r) => `/research/${r.slug}`),
  '/research/does-not-exist',
  '/projects/does-not-exist',
];

let failures = 0;
const fail = (message) => {
  failures += 1;
  console.error(`FAIL  ${message}`);
};

for (const route of routes) {
  let html;
  try {
    html = renderToStaticMarkup(
      createElement(MemoryRouter, { initialEntries: [route] }, createElement(App)),
    );
  } catch (error) {
    fail(`${route} threw during render: ${error.message}`);
    continue;
  }

  if (/\bundefined\b/.test(html.replace(/data-[\w-]+="[^"]*"/g, ''))) {
    fail(`${route} contains the literal text "undefined" (unresolved class or value)`);
  }

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const hrefs = [...html.matchAll(/\shref="([^"]*)"/g)].map((m) => m[1]);

  for (const href of hrefs) {
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('javascript')) continue;
    const [pathPart, hash] = href.split('#');
    if (hash && (pathPart === '' || pathPart === '/')) {
      if (!ids.has(hash) && route === '/') fail(`${route} links to missing section #${hash}`);
    }
    if (href.startsWith('/projects/')) {
      const slug = href.replace('/projects/', '').split(/[#?]/)[0];
      if (!PROJECTS.some((p) => p.slug === slug)) fail(`${route} links to unknown project ${href}`);
    }
    if (href.startsWith('/research/')) {
      const slug = href.replace('/research/', '').split(/[#?]/)[0];
      if (!RESEARCH.some((r) => r.slug === slug)) fail(`${route} links to unknown paper ${href}`);
    }
  }

  if (route === '/' && /Conclude One agent roles/.test(html)) {
    fail('homepage still renders the agent workflow diagram; it belongs in the case study');
  }
  if (route === '/projects/conclude-one' && !/Conclude One agent roles/.test(html)) {
    fail('Conclude One case study is missing the agent roles illustration');
  }
  if (route === '/') {
    for (const item of NAV_ITEMS) {
      if (!ids.has(item.id)) fail(`navigation item "${item.label}" has no section with id="${item.id}"`);
    }
    const mainSections = ['about', 'experience', 'projects', 'backend', 'research', 'evaluation', 'expertise', 'achievements', 'resume', 'contact'];
    for (const id of mainSections) {
      if (!ids.has(id)) fail(`home page missing section id="${id}"`);
    }
  }

  if (route.startsWith('/projects/') && !route.includes('does-not-exist')) {
    const slug = route.replace('/projects/', '');
    if (CASE_STUDIES.some((c) => c.slug === slug) && !/Technical approach/.test(html)) {
      fail(`${route} is a case study but lacks the approach section`);
    }
  }

  if (route.includes('does-not-exist') && !/not found/i.test(html)) {
    fail(`${route} should show a not-found state`);
  }

  console.log(`ok    ${route}  (${ids.size} ids, ${hrefs.length} links)`);
}

await server.close();

if (failures > 0) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log('\nAll route and navigation checks passed.');
