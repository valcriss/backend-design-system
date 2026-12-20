# Sidebar

Persistent side navigation for a backoffice. It supports grouped destinations, a controlled current location and an optional controlled collapsed state.

Contract: [sidebar.contract.json](./sidebar.contract.json). Examples: [sidebar.examples.tsx](./sidebar.examples.tsx).

## Rules

- Use actual `href` destinations, unique group and item ids, and translated labels.
- Provide the active item's id from the current route or location. Do not use the sidebar for destructive or local actions.
- Supply `collapse` only when the application manages the collapsed state. Icons retain accessible names and tooltips when labels are hidden.
- The surrounding layout owns positioning and height; Sidebar supplies its expanded and collapsed widths.
- Use `SidebarIcon` for supported Font Awesome Free icons.

## Accessibility

Native navigation links remain keyboard-accessible; the current link uses `aria-current`. The collapse button uses `aria-expanded` and a descriptive label.
