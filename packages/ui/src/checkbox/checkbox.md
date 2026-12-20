# Checkbox

A binary checkbox, optionally displaying an indeterminate state.

Contract: [checkbox.contract.json](./checkbox.contract.json). Examples: [checkbox.examples.tsx](./checkbox.examples.tsx).

## Use when
- A binary checkbox, optionally displaying an indeterminate state.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Provide a translated visible label.
- Use error to communicate validation; do not rely on color alone.
- Use density tokens; never resize the control in product code.

## Accessibility
- React Aria provides checkbox semantics, mixed state and keyboard activation.

## Variants

Use primary (default), secondary, warning or danger to indicate the meaning of the selected state. Color of checked or indeterminate selection, independent of validation and disabled states. Include explanatory text when color carries semantic meaning.
