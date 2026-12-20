// Builds design tokens (DTCG JSON) into:
//   dist/tokens.css   CSS custom properties (:root + [data-theme] + [data-density])
//   dist/tokens.json  flat, machine-readable list (consumed by registry generation)
//
// Flags: --watch (rebuild on change), --validate-only (checks, no output)

import { mkdir, writeFile } from 'node:fs/promises';
import { watch } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import StyleDictionary from 'style-dictionary';

const root = dirname(fileURLToPath(import.meta.url));
const src = (p) => join(root, 'src', p).replaceAll('\\', '/');
const dist = join(root, 'dist');
const PREFIX = 'ds';

const BASE_FILES = [
  src('primitives/*.json'),
  src('foundation/*.json'),
  src('semantic/*.json'),
  src('density/default.json'),
];

/** One StyleDictionary run per CSS selector. `source` tokens are the ones emitted. */
const BUILDS = [
  { id: 'base', selector: ':root', include: [], source: BASE_FILES },
  { id: 'dark', selector: '[data-theme="dark"]', include: BASE_FILES, source: [src('themes/dark.json')] },
  { id: 'compact', selector: '[data-density="compact"]', include: BASE_FILES, source: [src('density/compact.json')] },
  { id: 'comfortable', selector: '[data-density="comfortable"]', include: BASE_FILES, source: [src('density/comfortable.json')] },
];

const norm = (p) => p.replaceAll('\\', '/');
const tierOf = (filePath) => {
  const f = norm(filePath);
  // primitive: raw palette, never consumed directly.
  // foundation: scales (space, radius, font, motion), consumed directly.
  // semantic: meaning-based colors, themed. density: control sizing, switchable.
  if (f.includes('/primitives/')) return 'primitive';
  if (f.includes('/foundation/')) return 'foundation';
  if (f.includes('/density/')) return 'density';
  return 'semantic';
};

async function runBuild(build) {
  const sd = new StyleDictionary({
    usesDtcg: true,
    include: build.include,
    source: build.source,
    log: { warnings: 'disabled', verbosity: 'silent' },
    platforms: {
      css: {
        transformGroup: 'css',
        prefix: PREFIX,
        files: [
          {
            destination: `${build.id}.css`,
            format: 'css/variables',
            filter: (token) => token.isSource === true,
            options: { selector: build.selector, outputReferences: false },
          },
        ],
      },
    },
  });
  await sd.hasInitialized;
  const [file] = await sd.formatPlatform('css');
  const { allTokens } = await sd.getPlatformTokens('css');
  return { css: file.output, tokens: allTokens.filter((t) => t.isSource === true) };
}

const pathKey = (t) => t.path.join('.');

function validate(results) {
  const errors = [];
  const byId = Object.fromEntries(results.map((r) => [r.id, r]));
  const base = new Map(byId.base.tokens.map((t) => [pathKey(t), t]));

  // Overrides (dark theme, density modes) may only redefine tokens that exist in the base.
  for (const id of ['dark', 'compact', 'comfortable']) {
    for (const t of byId[id].tokens) {
      if (!base.has(pathKey(t))) errors.push(`${id}: "${pathKey(t)}" has no base definition`);
    }
  }
  // Theme parity: every semantic color must be themed in dark.
  const dark = new Set(byId.dark.tokens.map(pathKey));
  for (const t of byId.base.tokens) {
    if (tierOf(t.filePath) === 'semantic' && !dark.has(pathKey(t))) {
      errors.push(`dark: missing override for semantic token "${pathKey(t)}"`);
    }
  }
  // Density parity.
  for (const id of ['compact', 'comfortable']) {
    const have = new Set(byId[id].tokens.map(pathKey));
    for (const t of byId.base.tokens) {
      if (tierOf(t.filePath) === 'density' && !have.has(pathKey(t))) {
        errors.push(`${id}: missing density token "${pathKey(t)}"`);
      }
    }
  }
  return errors;
}

function flatten(results) {
  const byId = Object.fromEntries(results.map((r) => [r.id, r]));
  const valueOf = (t) => (typeof t.$value === 'string' || typeof t.$value === 'number' ? t.$value : String(t.$value));
  const overrides = (id) => new Map(byId[id].tokens.map((t) => [pathKey(t), valueOf(t)]));
  const dark = overrides('dark');
  const compact = overrides('compact');
  const comfortable = overrides('comfortable');

  return byId.base.tokens.map((t) => {
    const key = pathKey(t);
    const tier = tierOf(t.filePath);
    const value = { default: valueOf(t) };
    if (dark.has(key)) value.dark = dark.get(key);
    if (compact.has(key)) value.compact = compact.get(key);
    if (comfortable.has(key)) value.comfortable = comfortable.get(key);
    const entry = {
      path: key,
      cssVar: `--${t.name}`,
      type: t.$type ?? t.type ?? null,
      tier,
      // Agents must only consume semantic and density tokens. Primitives are an implementation detail.
      consumable: tier !== 'primitive',
      value,
    };
    if (t.$description) entry.description = t.$description;
    return entry;
  });
}

async function build({ validateOnly = false } = {}) {
  const results = [];
  for (const b of BUILDS) results.push({ id: b.id, ...(await runBuild(b)) });

  const errors = validate(results);
  if (errors.length) {
    console.error(`Token validation failed:\n- ${errors.join('\n- ')}`);
    process.exitCode = 1;
    return false;
  }
  if (validateOnly) {
    console.log('Tokens valid.');
    return true;
  }

  const css = results.map((r) => r.css.trim()).join('\n\n');
  const header = '/* GENERATED by packages/tokens/build.mjs. Do not edit. */\n\n';
  const tokens = flatten(results);

  await mkdir(dist, { recursive: true });
  await writeFile(join(dist, 'tokens.css'), `${header}${css}\n`);
  await writeFile(join(dist, 'tokens.json'), `${JSON.stringify({ prefix: PREFIX, tokens }, null, 2)}\n`);
  console.log(`Tokens built: ${tokens.length} tokens -> dist/tokens.css, dist/tokens.json`);
  return true;
}

const args = new Set(process.argv.slice(2));
await build({ validateOnly: args.has('--validate-only') });

if (args.has('--watch')) {
  let timer;
  watch(join(root, 'src'), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => build().catch((e) => console.error(e)), 100);
  });
  console.log('Watching tokens...');
}
