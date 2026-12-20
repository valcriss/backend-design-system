import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const manifests = ['', 'packages/tokens/', 'packages/ui/', 'packages/agent/']
  .map((path) => JSON.parse(readFileSync(fileURLToPath(new URL('../' + path + 'package.json', import.meta.url)), 'utf8')));
const version = manifests[0].version;
const tag = process.argv[2] ?? `v${version}`;

if (!/^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(tag) || tag !== `v${version}`) {
  throw new Error(`Release tag must be v${version} (stable SemVer), got ${tag}.`);
}

for (const pkg of manifests.slice(1)) {
  if (pkg.version !== version || pkg.private || pkg.publishConfig?.registry !== 'https://npm.pkg.github.com') {
    throw new Error(`Invalid release configuration for ${pkg.name}: expected version ${version} and GitHub Packages registry.`);
  }
}
console.log(`Release ${tag}: all three packages are aligned.`);
