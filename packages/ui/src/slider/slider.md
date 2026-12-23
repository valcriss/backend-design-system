# Slider

A single-value slider for a bounded numeric range.

Contract: [slider.contract.json](./slider.contract.json). Examples: [slider.examples.tsx](./slider.examples.tsx).

## Use when
- A single-value slider for a bounded numeric range.

## Avoid
- Do not use as a replacement for unrelated controls.

## Rules
- Provide a translated visible label.
- Use error to communicate validation; do not rely on color alone.
- Use density tokens; never resize the control in product code.
- Use a number input for precision-critical values.
- When the steps stand for something else than their number (durations, levels), give formatValue.

## Accessibility
- Native range exposes min, max and value; supports keyboard arrow keys.

## Variants

Use primary (default), secondary, warning or danger to indicate the meaning of the selected state. Accent color of the native range control, independent of validation. Include explanatory text when color carries semantic meaning.
