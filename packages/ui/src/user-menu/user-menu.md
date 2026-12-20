# UserMenu

Account identity and actions for a backoffice header. Shows a circular avatar image when supplied, with initials as a fallback, and opens an accessible menu.

Contract: [user-menu.contract.json](./user-menu.contract.json). Examples: [user-menu.examples.tsx](./user-menu.examples.tsx).

## Rules

- Supply the actual display name, translated menu label and a non-empty list of real destinations or actions with unique ids.
- Use `href` for navigation and `onAction` for action ids. The host application handles authentication, routing, and any required destructive confirmation.
- Open profile, preferences and standalone account settings in a dedicated application page or a `Dialog`. Prefer `onAction` for a short modal and `href` for a full settings page. Do not inject a panel into an unrelated page unless explicitly requested.
- Use an avatar URL when available; initials are automatically derived from the display name. No identity image is required.
- Reserve `danger` for destructive or session-ending actions. Do not use it as decoration.
- The component handles menu keyboard navigation, focus and dismissal via React Aria.
- The avatar trigger and opened menu share the same width, including when the trigger grows to fit the user's name. Long menu labels wrap instead of widening the menu.

## Accessibility

The trigger is named from the label and user name. The decorative avatar is hidden from assistive technology; the user's name remains visible. The menu closes on selection or Escape and returns focus to the trigger.
