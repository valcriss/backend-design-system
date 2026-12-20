# FileInput

Native file picker for one or more local attachments.

Contract: [file-input.contract.json](./file-input.contract.json). Examples: [file-input.examples.tsx](./file-input.examples.tsx).

## Use when
- Native file picker for one or more local attachments.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Provide a translated visible label.
- Use error to communicate validation; do not rely on color alone.
- Use density tokens; never resize the control in product code.
- Validate MIME type, size and content on the server; accept is only a picker hint.

## Accessibility
- The label identifies the input; helper and error messages are associated with it.
- Native or React Aria keyboard interaction and visible focus are preserved.
