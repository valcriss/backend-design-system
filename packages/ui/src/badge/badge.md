# Badge

Compact inline label indicating status or category.

Contract: [badge.contract.json](./badge.contract.json). Examples: [badge.examples.tsx](./badge.examples.tsx).

## Use when
- Compact inline label indicating status or category.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Always display a status with `Badge`, never as plain text or a custom colored element.
- Use semantic variants for meaning, never decorative color alone.
- Always communicate status in translated text.
- In a table or similar layout, use `isFullWidth` for each comparable badge in the same column. The parent column gives them a shared width; labels are centered, and longer labels can wrap. Keep the default natural width for standalone badges and inline groups.

## Accessibility
- Uses text, not color alone, to describe the status.
