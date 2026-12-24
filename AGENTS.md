# Backoffice Design System: agent guide

React design system for backoffice UIs (data-dense screens: lists, detail, forms). Read this file first, then use the index.

When consuming the published `@valcriss/backoffice-ds-agent` package, resolve the paths below from `node_modules/@valcriss/backoffice-ds-agent/dist/`. Source and example files are reference material only: import components from `@valcriss/backoffice-ds-ui`, not from the documentation bundle. The commands and contribution checklist below apply only to the design system repository, not to consuming applications.

## Where to look (load only what you need)

1. [registry.json](registry.json): index of every consumable token and component.
2. `packages/ui/src/<component>/<component>.contract.json`: exact props, allowed values, states, rules. **Read it before using a component.**
3. `<component>.md`: when to use it, do and don't.
4. `<component>.examples.tsx`: canonical examples. Copy their structure.

If a component or token is not in the registry, it does not exist. Do not invent props, variants or token names. If something is missing, say so instead of working around it.

## Hard rules

- Import UI only from `@valcriss/backoffice-ds-ui`. Never import `react-aria-components` in product code.
- No raw values. Never write hex colors, `rgb()`, or pixel sizes. Use CSS variables from the registry: `var(--ds-color-text-primary)`, `var(--ds-space-3)`, `var(--ds-radius-md)`.
- Use **semantic** color tokens (`color.surface.*`, `color.text.*`, `color.border.*`, `color.action.*`, `color.feedback.*`). The raw palette (`color.blue.600`...) is not consumable.
- Do not set height, padding or font size on controls. They follow density tokens (`[data-density]`).
- Handlers are `onPress`, never `onClick`.
- **Links:** write a plain `<a href>`: `styles.css` styles it. A link is never underlined; hovering changes its color only. Do not restyle links.
- Every data view handles all states: loading, empty, error, forbidden. (Conventions will live in `conventions/`.)
- User-facing text goes through the i18n layer in real screens. Literals appear only in examples.
- Destructive actions require a confirmation step.
- **Record creation and editing:** use the design system's `Dialog` to host the form by default. Only use an inline form, separate page or another presentation if the user explicitly requests it. Keep the underlying list or detail view in place, prefill existing record values when editing, and provide save and cancel actions. Cancel must not persist changes.
- **Account, profile, preferences and standalone settings:** open a dedicated application page or a design system `Dialog`; never insert a settings/profile panel into an unrelated current page unless the user explicitly requests it. Prefer a modal for short settings and a dedicated page for complex or multi-section settings. Preserve the current page, filters and scroll context when using a modal. Immediately applied settings (such as theme and density) may take effect directly; use save/cancel for draft forms.
- **Statuses:** always display a status (the state of a record, such as active, pending or failed) with `Badge`, never as plain text or a custom colored element. Choose the variant by meaning (`success`, `warning`, `danger`, `primary` for informational or in progress, `secondary` for neutral or inactive) and keep the same variant for the same status on every screen. The label stays translated text.
- **Badges in columns:** when one badge per row represents the same field in a table, list or similar layout, align their left and right edges vertically and center their labels. Use `Badge` with `isFullWidth` in a shared column, letting the container determine the width; do not size each badge individually. Keep the default natural width for standalone badges, inline metadata and groups of unrelated badges.
- **Help text:** write for a novice user. Use plain words, and always add help text to any technical or complex notion (field, setting, column, status or action) that says what it means and what it changes. On a form control, use its `description` prop; where there is no such prop, use `Tooltip`. Instructions the user needs to complete the task stay visible, never only in a tooltip.
- **Vertical alignment:** always check that similar elements (fields, buttons, badges, icons, labels, cards) line up vertically, within a row and across rows. Verify it on the rendered screen, including when some items have help text, an error message or a longer label than their neighbors.
- **Motion:** use the component's built-in animations and motion tokens for interaction feedback; avoid adding decorative or repetitive page animations. Respect `prefers-reduced-motion` and never delay keyboard focus, input updates or important error feedback.

## Theming and density

Set `data-theme="dark"` and `data-density="compact|default|comfortable"` on `<html>`. Import styles once:

```ts
import '@valcriss/backoffice-ds-tokens/css';
import '@valcriss/backoffice-ds-ui/styles.css';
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
packages/agent    generated documentation bundle for consuming projects
apps/storybook    human workshop, independent from this guide
scripts/          registry generation
```

Generated, do not edit: `registry.json`, `llms.txt`, `packages/*/dist`.
