import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const files = ['', 'packages/tokens/', 'packages/ui/', 'packages/agent/']
  .map((path) => fileURLToPath(new URL('../' + path + 'package.json', import.meta.url)));
const manifests = files.map((file) => JSON.parse(readFileSync(file, 'utf8')));
const [, , arg, requestedVersion] = process.argv;
const stableVersion = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const setVersion = arg === '--set';
const version = setVersion ? requestedVersion : manifests[0].version;
const tag = setVersion ? `v${version}` : arg ?? `v${version}`;

if (!stableVersion.test(version ?? '') || tag !== `v${version}`) {
  throw new Error(`Release tag must be v${version} (stable SemVer), got ${tag}.`);
}

for (const pkg of manifests.slice(1)) {
  if (pkg.private || pkg.publishConfig?.registry !== 'https://npm.pkg.github.com') {
    throw new Error(`Invalid publishing configuration for ${pkg.name}: expected a publishable GitHub Packages manifest.`);
  }
  if (!setVersion && pkg.version !== version) {
    throw new Error(`Version mismatch for ${pkg.name}: found ${pkg.version}, expected ${version}. Run pnpm release:version ${version}.`);
  }
}

if (setVersion) {
  for (const [index, pkg] of manifests.entries()) {
    pkg.version = version;
    writeFileSync(files[index], JSON.stringify(pkg, null, 2) + '\n');
  }
}
console.log(`Release ${tag}: all three packages are aligned.`);
