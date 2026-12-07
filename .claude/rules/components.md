---
paths:
  - "components/**/*.{ts,tsx}"
  - "lib/**/*.{ts,tsx}"
---

# Working on components and helpers

- Before changing what a component renders, its parts or its props, read `docs/guidelines/components.md` (levels, principles, conventions). Before adding, renaming or removing anything an app imports, read `docs/guidelines/public-api.md`.
- shadcn code is changed in place, each change marked `// Aperia:`. A fix goes in the component, never in an example or an app.
- Refreshing a component from shadcn, or adding one: `docs/guidelines/workflow.md`, Adding a component (the CLI writes to the wrong path).
- A component's `## Behavior` sentences are tested in `tests/behavior/<dir>.spec.ts`; change the page, the component and the test together.
