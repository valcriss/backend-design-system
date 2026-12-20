# Button

Triggers an action. Contract: [button.contract.json](./button.contract.json). Examples: [button.examples.tsx](./button.examples.tsx).

## Choosing a variant

| Situation | Variant |
|---|---|
| The one main action of the page, form or dialog | `primary` |
| Any other action of equal importance | `secondary` (default) |
| Toolbars, table row actions, cancel | `ghost` |
| Delete, revoke, refund, anything hard to undo | `danger` + confirmation |
| An action that requires attention without being inherently destructive | `warning` |

## Do

- Use `isPending` while an async action runs. The button stays focusable and the state is announced.
- Give icon-only buttons an `aria-label`.
- Use short verb labels: "Save", "Export CSV", "Delete order".

## Don't

```tsx
// Two primary buttons in the same region
<Button variant="primary">Save</Button>
<Button variant="primary">Publish</Button>

// Raw styling: size and color come from tokens and density
<Button style={{ background: '#1f5fe0', height: 36 }}>Save</Button>

// Disabling during submit (loses focus, no feedback): use isPending
<Button isDisabled={saving}>Save</Button>

// onClick: the API is onPress
<Button onClick={save}>Save</Button>

// Destructive action with no confirmation
<Button variant="danger" onPress={deleteOrder}>Delete</Button>
```
