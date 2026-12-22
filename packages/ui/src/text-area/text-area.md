# TextArea

Multi-line text entry with label, help and validation.

Contract: [text-area.contract.json](./text-area.contract.json). Examples: [text-area.examples.tsx](./text-area.examples.tsx).

## Use when
- Free text of several lines, or a document such as JSON.

## Avoid
- A single short value: use TextInput.

## Rules
- Provide a translated visible label.
- Use isCode for structured text.

## Accessibility
- The label identifies the field; helper and error messages are associated with it.
- Native keyboard editing and visible focus are preserved.
