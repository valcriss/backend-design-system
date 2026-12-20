# ProgressBar

Use a read-only progress bar to represent completion of a task or operation. Pass a percentage (`0`–`100`) as `value`. Values outside this range are clamped. Use `isIndeterminate` when the progress is unknown; no percentage is shown or announced in this mode.

The bar fills the parent's width and follows the current density. For dense views, hide the visible label with `showLabel={false}` while still supplying a meaningful accessible `label` (for example one identifying the row). `showValue` toggles the visible percentage. Use `Slider` instead when the user can edit the value.

Use variants for semantic meaning and communicate warning or danger status in text. Changes to known progress are animated with motion tokens; unknown progress sweeps across the track. Both respect reduced-motion preferences.

Contract: [progress-bar.contract.json](./progress-bar.contract.json). Examples: [progress-bar.examples.tsx](./progress-bar.examples.tsx).
