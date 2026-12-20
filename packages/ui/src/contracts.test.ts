// Guards the agent-facing source of truth: every component contract must match the real code.
// If this fails, either the contract or the component is wrong, and agents would be misled.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Node, Project } from 'ts-morph';
import { describe, expect, it } from 'vitest';

const srcDir = dirname(fileURLToPath(import.meta.url));
const uiRoot = join(srcDir, '..');
const tokensJsonPath = join(uiRoot, '..', 'tokens', 'dist', 'tokens.json');

interface ContractProp {
  type: string;
  values?: string[];
  required?: boolean;
  default?: unknown;
  description: string;
}
interface Contract {
  name: string;
  props: Record<string, ContractProp>;
  states: string[];
  usage: { useWhen: string[]; avoidWhen: string[]; rules: string[] };
  accessibility: string[];
  tokens: string[];
}

const componentDirs = readdirSync(srcDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => join(srcDir, d.name))
  .filter((dir) => readdirSync(dir).some((f) => f.endsWith('.contract.json')));

const project = new Project({ skipAddingFilesFromTsConfig: true });

const tokensJson = JSON.parse(readFileSync(tokensJsonPath, 'utf8')) as {
  tokens: { cssVar: string; consumable: boolean }[];
};
const consumableVars = new Set(tokensJson.tokens.filter((t) => t.consumable).map((t) => t.cssVar));

const unquote = (s: string) => s.replace(/^['"]|['"]$/g, '');

describe('component contracts', () => {
  it('finds at least one contract', () => {
    expect(componentDirs.length).toBeGreaterThan(0);
  });

  for (const dir of componentDirs) {
    const slug = dir.split(/[\\/]/).at(-1)!;
    const contractPath = join(dir, `${slug}.contract.json`);
    const contract = JSON.parse(readFileSync(contractPath, 'utf8')) as Contract;

    describe(contract.name, () => {
      it('ships every required file', () => {
        for (const ext of ['tsx', 'module.css', 'md', 'examples.tsx', 'test.tsx']) {
          expect(existsSync(join(dir, `${slug}.${ext}`)), `${slug}.${ext}`).toBe(true);
        }
      });

      it('is complete', () => {
        expect(contract.states.length).toBeGreaterThan(0);
        expect(contract.usage.useWhen.length).toBeGreaterThan(0);
        expect(contract.usage.avoidWhen.length).toBeGreaterThan(0);
        expect(contract.usage.rules.length).toBeGreaterThan(0);
        expect(contract.accessibility.length).toBeGreaterThan(0);
        for (const [name, prop] of Object.entries(contract.props)) {
          expect(prop.description, `props.${name}.description`).toBeTruthy();
        }
      });

      it(`props match ${contract.name}Props in the source`, () => {
        const file = project.addSourceFileAtPath(join(dir, `${slug}.tsx`));
        const iface = file.getInterfaceOrThrow(`${contract.name}Props`);
        const actual = new Map(iface.getProperties().map((p) => [unquote(p.getName()), p]));

        expect([...actual.keys()].sort()).toEqual(Object.keys(contract.props).sort());

        for (const [name, spec] of Object.entries(contract.props)) {
          const prop = actual.get(name)!;
          expect(!prop.hasQuestionToken(), `${name} required`).toBe(spec.required === true);

          const typeNode = prop.getTypeNodeOrThrow();
          if (spec.type === 'enum') {
            expect(Node.isUnionTypeNode(typeNode), `${name} should be a union`).toBe(true);
            const values = Node.isUnionTypeNode(typeNode)
              ? typeNode.getTypeNodes().map((n) => unquote(n.getText()))
              : [];
            expect(values, `${name} values`).toEqual(spec.values);
          } else if (spec.type === 'function') {
            expect(Node.isFunctionTypeNode(typeNode), `${name} should be a function type`).toBe(true);
          } else {
            expect(typeNode.getText(), `${name} type`).toBe(spec.type);
          }
        }
      });

      it('is exported from the package entry', () => {
        const index = readFileSync(join(srcDir, 'index.ts'), 'utf8');
        expect(index).toMatch(new RegExp(`export \\{[^}]*\\b${contract.name}\\b[^}]*\\}`));
      });

      it('lists exactly the tokens its CSS uses, and they are all consumable', () => {
        const css = readFileSync(join(dir, `${slug}.module.css`), 'utf8');
        const used = [...new Set([...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]!))].sort();
        expect([...contract.tokens].sort()).toEqual(used);
        for (const v of used) {
          expect(consumableVars.has(v), `${v} must be a semantic or density token`).toBe(true);
        }
      });
    });
  }
});
