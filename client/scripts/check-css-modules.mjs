// Flags CSS module class names referenced in TSX but never defined in the matching SCSS.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = new URL('../src/', import.meta.url).pathname;
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
);
const files = walk(root);
const tsx = files.filter((f) => f.endsWith('.tsx'));

let problems = 0;
for (const file of tsx) {
  const src = readFileSync(file, 'utf8');
  const imp = src.match(/import\s+styles\s+from\s+'([^']+\.module\.scss)'/);
  if (!imp) continue;
  const scssPath = join(dirname(file), imp[1]);
  const scss = readFileSync(scssPath, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '');

  // Class names defined in the stylesheet, including nested "&__x" and "&--x" forms.
  const defined = new Set();
  for (const m of scss.matchAll(/\.([A-Za-z_][\w-]*)/g)) defined.add(m[1]);
  // Nested "&--mod" and "&.mod" resolve against the parent class.
  const parents = [...scss.matchAll(/\.([A-Za-z_][\w-]*)\s*\{[^}]*?\}/g)].map((m) => m[1]);
  for (const p of parents) for (const m of scss.matchAll(/&([-_][\w-]*|\.[\w-]+)/g)) {
    const suffix = m[1].replace(/^\./, '');
    defined.add(p + suffix);
  }
  for (const m of scss.matchAll(/&\.([\w-]+)/g)) defined.add(m[1]);

  const used = new Set([
    ...[...src.matchAll(/styles\.([A-Za-z_][\w]*)/g)].map((m) => m[1]),
    ...[...src.matchAll(/styles\['([^']+)'\]/g)].map((m) => m[1]),
  ]);
  for (const name of used) {
    if (!defined.has(name)) {
      problems += 1;
      console.error(`${file.replace(root, 'src/')}: styles.${name} not defined in ${imp[1]}`);
    }
  }
}

if (problems) {
  console.error(`\n${problems} undefined CSS module reference(s).`);
  process.exit(1);
}
console.log('All CSS module class references resolve.');
