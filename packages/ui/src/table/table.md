# Table

Data table with explicit ready, loading, empty, error and forbidden states.

Contract: [table.contract.json](./table.contract.json). Examples: [table.examples.tsx](./table.examples.tsx).

## Use when
- Data table with explicit ready, loading, empty, error and forbidden states.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Provide column labels, row ids and localized state messages.
- Do not render data in loading, error or forbidden states.
- Use Button for row actions; destructive actions require confirmation.
- For a status column, render each corresponding `Badge` with `isFullWidth` so the badges share the cell width and their labels are centered.

## Accessibility
- Native table semantics, column headers, optional row headers and announced states.
