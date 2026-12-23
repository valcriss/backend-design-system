# Drawer

A side panel for a companion view, such as a preview, that the user consults while working on the page. It is not modal: the page stays usable.

Place it as a sibling of the main content inside a flex row. Unpinned, it floats above the right side of the page and closes with Escape. Pinned (`isPinned`, wide screens only), it takes its own column and stays until closed. Provide `onPinnedChange`, `pinLabel` and `unpinLabel` to let the user choose, and remember the choice.

The contents are unmounted when closed: keep state that must survive above the Drawer. Do not use it for forms that create or edit records; use `Dialog`.

Contract: [drawer.contract.json](./drawer.contract.json). Examples: [drawer.examples.tsx](./drawer.examples.tsx).
