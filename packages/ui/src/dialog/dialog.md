# Dialog

Use the modal dialog for creating or editing a record unless the user explicitly requests a different presentation. The underlying list or detail stays in place. Provide a translated title, close label and a form with save and cancel actions. Prefill existing data when editing and commit changes only on successful save. Keep validation errors in the dialog; cancel and close do not persist changes. Choose `size="large"` for wider forms, and `size="xlarge"` for editors with several fields side by side on each line.

React Aria manages modal focus, Escape and focus restoration. Outside clicks do not dismiss the dialog, avoiding accidental loss of drafts. The application owns form state and any unsaved-change confirmation.

For short account/profile/preferences tasks, use a Dialog to preserve the current page and navigation context. Complex or multi-section settings can use a dedicated page instead. Immediate settings (theme, density) need no draft or save step; use a clear close action.

Control visibility via `isOpen` and leave the `Dialog` and its last content mounted in the parent when closing so the exit animation can finish. Reset the draft on the next opening. Reduced-motion preferences disable the animation.

Contract: [dialog.contract.json](./dialog.contract.json). Examples: [dialog.examples.tsx](./dialog.examples.tsx).
