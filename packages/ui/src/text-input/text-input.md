# TextInput

Single-line text entry with label, help and validation.

Contract: [text-input.contract.json](./text-input.contract.json). Examples: [text-input.examples.tsx](./text-input.examples.tsx).

## Use when
- Single-line text entry with label, help and validation.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Provide a translated visible label.
- Use error to communicate validation; do not rely on color alone.
- Use density tokens; never resize the control in product code.

## Accessibility
- The label identifies the input; helper and error messages are associated with it.
- Native or React Aria keyboard interaction and visible focus are preserved.
