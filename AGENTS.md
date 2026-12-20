# Backoffice Design System: agent guide

React design system for backoffice UIs (data-dense screens: lists, detail, forms). Read this file first, then use the index.

## Where to look (load only what you need)

1. [registry.json](registry.json): index of every consumable token and component.
2. `packages/ui/src/<component>/<component>.contract.json`: exact props, allowed values, states, rules. **Read it before using a component.**
3. `<component>.md`: when to use it, do and don't.
4. `<component>.examples.tsx`: canonical examples. Copy their structure.

If a component or token is not in the registry, it does not exist. Do not invent props, variants or token names. If something is missing, say so instead of working around it.

## Hard rules

- Import UI only from `@backoffice-ds/ui`. Never import `react-aria-components` in product code.
- No raw values. Never write hex colors, `rgb()`, or pixel sizes. Use CSS variables from the registry: `var(--ds-color-text-primary)`, `var(--ds-space-3)`, `var(--ds-radius-md)`.
- Use **semantic** color tokens (`color.surface.*`, `color.text.*`, `color.border.*`, `color.action.*`, `color.feedback.*`). The raw palette (`color.blue.600`...) is not consumable.
- Do not set height, padding or font size on controls. They follow density tokens (`[data-density]`).
- Handlers are `onPress`, never `onClick`.
- Every data view handles all states: loading, empty, error, forbidden. (Conventions will live in `conventions/`.)
- User-facing text goes through the i18n layer in real screens. Literals appear only in examples.
- Destructive actions require a confirmation step.

## Theming and density

Set `data-theme="dark"` and `data-density="compact|default|comfortable"` on `<html>`. Import styles once:

```ts
import '@backoffice-ds/tokens/css';
import '@backoffice-ds/ui/styles.css';
```

## Commands

```
pnpm install
pnpm build         # tokens, then ui, then storybook
pnpm test          # unit, accessibility and contract tests
pnpm typecheck
pnpm lint          # eslint + stylelint (forbids raw values in component CSS)
pnpm registry      # regenerate registry.json and llms.txt after changing tokens or contracts
pnpm storybook     # human-facing workshop. Agents do not need it.
```

## Contributing a component (checklist)

Create `packages/ui/src/<name>/` with: `<name>.tsx`, `<name>.module.css`, `<name>.contract.json`, `<name>.md`, `<name>.examples.tsx`, `<name>.test.tsx`, `<name>.stories.tsx` (humans only). Export it from `src/index.ts`. Then run `pnpm registry && pnpm test && pnpm lint`.

`src/contracts.test.ts` fails if the contract and the code diverge (props, enum values, required flags, token list). Fix the contract or the code, never the test.

## Layout

```
packages/tokens   DTCG JSON -> CSS variables + tokens.json
packages/ui       components (contract, examples, tests, stories)
apps/storybook    human workshop, independent from this guide
scripts/          registry generation
```

Generated, do not edit: `registry.json`, `llms.txt`, `packages/*/dist`.
