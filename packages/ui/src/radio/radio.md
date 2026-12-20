# Radio

A labeled group of mutually exclusive radio options.

Contract: [radio.contract.json](./radio.contract.json). Examples: [radio.examples.tsx](./radio.examples.tsx).

## Use when
- A labeled group of mutually exclusive radio options.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Provide a translated visible label.
- Use error to communicate validation; do not rely on color alone.
- Use density tokens; never resize the control in product code.

## Accessibility
- Native fieldset, legend and same-name radio controls enable arrow-key selection.

## Variants

Use primary (default), secondary, warning or danger to indicate the meaning of the selected state. Accent color of selected radio options; does not change validation. Include explanatory text when color carries semantic meaning.
