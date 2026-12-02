---
name: base-ui
description: Build or modify this project's interactive React UI with @base-ui/react. Use when selecting a primitive, composing triggers or links, styling component states, or working on keyboard, focus, portal, or RTL behavior in Base UI.
---

# Base UI

1. Check `components/` and the relevant feature for an existing component or composition to reuse. Keep shared components in `components/` and feature-specific compositions in `features/`.
2. Consult the [official Base UI documentation index](https://base-ui.com/llms.txt) and open the Markdown page for the primitive being changed. Confirm imports, component parts, props, and state attributes against the version resolved in `pnpm-lock.yaml` or its installed types when the online docs differ.
3. Style the primitive with the project's Tailwind CSS v4 conventions and the documented state attributes. When using `render` with a custom component, make sure it passes the supplied props and ref to the underlying element. Preserve link and button semantics and follow the primitive's `nativeButton` guidance where applicable.
4. Keep pages and layouts as Server Components. Scope client state and event handlers to the interactive component. Preserve accessible names and check the affected keyboard and focus behavior. For direction-sensitive primitives, preserve the document's RTL direction and consult the Direction Provider docs for Base UI behavior, including portaled content.

## References

- For custom triggers and element substitution, see [Composition](https://base-ui.com/react/handbook/composition.md).
- For Tailwind state selectors and component styling, see [Styling](https://base-ui.com/react/handbook/styling.md).
- For accessible labels, keyboard interaction, and focus, see [Accessibility](https://base-ui.com/react/overview/accessibility.md).
- For RTL positioning and keyboard behavior, see [Direction Provider](https://base-ui.com/react/utils/direction-provider.md).
