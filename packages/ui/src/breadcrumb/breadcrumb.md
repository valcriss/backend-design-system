# Breadcrumb

Hierarchical navigation links with the current page identified.

Contract: [breadcrumb.contract.json](./breadcrumb.contract.json). Examples: [breadcrumb.examples.tsx](./breadcrumb.examples.tsx).

## Use when
- Hierarchical navigation links with the current page identified.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Use real href values for navigable ancestors. Last item is the current page.

## Accessibility
- Uses landmark navigation, ordered list and aria-current=page.
