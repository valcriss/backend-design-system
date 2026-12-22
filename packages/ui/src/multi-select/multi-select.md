# MultiSelect

Selection of several options from a short visible list.

Contract: [multi-select.contract.json](./multi-select.contract.json). Examples: [multi-select.examples.tsx](./multi-select.examples.tsx).

## Use when
- Several values chosen from a list, such as files of one input.

## Avoid
- A single choice: use Select or Radio.

## Rules
- Provide a translated visible label.
- Explain how to select several options when the audience may not know.

## Accessibility
- A native multiple selection keeps platform keyboard behaviour.
- The label identifies the list; messages are associated with it.
