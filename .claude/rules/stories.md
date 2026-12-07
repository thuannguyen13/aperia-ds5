---
paths:
  - "**/*.stories.tsx"
  - "docs/design-language/**/*.mdx"
---

# Writing stories

Follow `CONTRIBUTING.md`, Stories: imports from the component's own file, titles `Components/<Group>/<Name>` from `site.ts`, a `Default` story, controls for every prop, `render:` stories that use their args. Read the component's file before writing its story. A story a behavior test opens by id keeps its id; check `tests/behavior/` before renaming one.
