A tinted, blurred surface for things that float over moving content.

Add `sb-glass` to the element and give it its own padding. Use it for the header, phone navigation, sheets, dialogs and body age insights.

- Only use it where something moves underneath. Everywhere else, use Panel.
- Keep the tint: it is what keeps `ink` and `ink-soft` readable.
- It falls back to `surface` without blur support, or when someone prefers less transparency.
