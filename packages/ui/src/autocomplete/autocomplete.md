# Autocomplete

Text field offering suggestions while allowing free text.

Contract: [autocomplete.contract.json](./autocomplete.contract.json). Examples: [autocomplete.examples.tsx](./autocomplete.examples.tsx).

## Use when
- Text field offering suggestions while allowing free text.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Provide a translated visible label.
- Use error to communicate validation; do not rely on color alone.
- Use density tokens; never resize the control in product code.
- Suggestions are optional; free text remains valid.
- The suggestion list matches the full width of the input and toggle button, and long suggestions wrap within it.

## Accessibility
- React Aria combobox handles arrows, Enter, Escape, focus and screen reader announcement.

## Variants

Use primary (default), secondary, warning or danger to indicate the meaning of the selected state. Semantic highlight for selected suggestions; field validation remains independent. Include explanatory text when color carries semantic meaning.
