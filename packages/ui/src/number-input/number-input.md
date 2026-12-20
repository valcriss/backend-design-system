# NumberInput

Numeric entry supporting empty values, bounds and a step.

Contract: [number-input.contract.json](./number-input.contract.json). Examples: [number-input.examples.tsx](./number-input.examples.tsx).

## Use when
- Numeric entry supporting empty values, bounds and a step.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Provide a translated visible label.
- Use error to communicate validation; do not rely on color alone.
- Use density tokens; never resize the control in product code.
- Validate business constraints before saving.

## Accessibility
- The label identifies the input; helper and error messages are associated with it.
- Native or React Aria keyboard interaction and visible focus are preserved.
