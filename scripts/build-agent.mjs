import { copyFileSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const agentRoot = realpathSync(join(root, 'packages/agent'));
if (agentRoot !== resolve(realpathSync(root), 'packages/agent')) {
  throw new Error('Unexpected agent package directory.');
}
const output = join(agentRoot, 'dist');
// This fixed generated directory is the only output; remove obsolete docs.
rmSync(output, { recursive: true, force: true });

function copy(path) {
  const destination = join(output, path);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(join(root, path), destination);
}

function copyTree(path, filter = () => true) {
  for (const entry of readdirSync(join(root, path), { withFileTypes: true })) {
    const child = join(path, entry.name);
    if (entry.isDirectory()) copyTree(child, filter);
    else if (filter(entry.name)) copy(child);
  }
}

// Keep paths identical to registry.json and llms.txt. The bundle is
// self-contained even when installed outside the design system repository.
for (const path of ['AGENTS.md', 'registry.json', 'llms.txt']) copy(path);
copyTree('packages/tokens/src');
copyTree('packages/ui/src', (name) => !/\.(test|stories)\.[jt]sx?$/.test(name) && name !== 'contracts.test.ts');

const registry = JSON.parse(readFileSync(join(output, 'registry.json'), 'utf8'));
for (const component of registry.components) {
  for (const path of Object.values(component.files)) {
    readFileSync(join(output, path));
  }
}
console.log(`Agent documentation built: ${registry.components.length} components -> ${relative(root, output)}`);
