# Tabs

Switches between views of the same content, such as the kinds of records of a list. One tab is selected and its panel is shown below; arrow keys move between tabs.

Keep the selected tab in your application state (`selectedId`, `onSelectionChange`). A `count` shows how many records a view holds. Use short labels. Do not use it to move between pages of the application (use `Sidebar` or `Breadcrumb`), nor to split a form that is saved at once.

Contract: [tabs.contract.json](./tabs.contract.json). Examples: [tabs.examples.tsx](./tabs.examples.tsx).
