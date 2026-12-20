# Select

Searchable single-selection field with a controlled option key.

Contract: [select.contract.json](./select.contract.json). Examples: [select.examples.tsx](./select.examples.tsx).

## Use when
- Searchable single-selection field with a controlled option key.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Provide a translated visible label.
- Use error to communicate validation; do not rely on color alone.
- Use density tokens; never resize the control in product code.
- Use option ids for data and translated labels for display. Free text is not a valid selection.
- The options list matches the full width of the input and toggle button, and long options wrap within it.

## Accessibility
- React Aria combobox provides keyboard filtering and selection with announced options.

## Variants

Use primary (default), secondary, warning or danger to indicate the meaning of the selected state. Semantic highlight for the selected option; field validation remains independent. Include explanatory text when color carries semantic meaning.
