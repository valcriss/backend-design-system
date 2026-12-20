# Search

Search entry with a magnifying-glass icon and optional native clear affordance.

Contract: [search.contract.json](./search.contract.json). Examples: [search.examples.tsx](./search.examples.tsx).

## Use when
- Search entry with a magnifying-glass icon and optional native clear affordance.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Use a visible translated label.
- Debounce server requests in the product when needed.

## Accessibility
- The label identifies the input; helper and error messages are associated with it.
- Native or React Aria keyboard interaction and visible focus are preserved.
