# CLAUDE.md

Loads at the start of every session. It holds what applies to any work here and says what to read before each kind of work; the rest loads on demand (`.claude/rules/`, by the files opened) or is read when this index says so.

## What this library is

Aperia's internal React component library (shadcn/ui + Tailwind v4 + Radix), published to npm from `dist/` and consumed by other Aperia products, notably `../aperia-ask-nanci`, Sales Portal and Titan. It is the single source of truth for UI across those apps: consumers import from `"aperia-ds5"` directly and never wrap or re-export a component.

## Safety rules

- **Never publish without asking.** No real `npm run cc:publish`, `npm run publish:icons`, `npx figma connect publish` without `--dry-run`, or `npm publish`. Show the planned changes and the dry run output (`npm run cc:publish -- --dry-run`, `npm publish --dry-run`) first, then wait for explicit approval.
- **Figma: Enhanced is live, the original is frozen.** All Figma work and every Code Connect template targets Aperia Shadcn Library (Enhanced), key `uXivJU4N3R0LWu0mbimHWt`. The original, key `XERddNbyfcDl7jAmRDbgqt`, is what Ask Nanci production runs: never edit, publish or unpublish it, or publish Code Connect to it. In Enhanced, add freely but never rename or delete a token or variant value (Swap library matches by name).
- **`docs/plans/` is never committed.** It holds the lead's plans and the owner's notes (`status-notes.md`), and `.gitignore` keeps it out.
- **Branches and pushes.** Work on a short branch from `dev` (`feat/`, `fix/`, `docs/`, `chore/` or `exp/` and a lowercase name); push only when the owner asks.
- **Never edit scratch or build output by hand**, or include it in a repo-wide find-and-replace: `.team/`, `test-results/`, `storybook-static/`, `dist/`, `.claude/worktrees/`, `.git/`.

## Every mistake becomes a check

Encode a correction in the same change that makes it, with a passing and a failing case and a message that says what to do instead: code in ESLint (`eslint-rules/`, or `eslint-config/` for a rule apps need), pages in `scripts/check-docs.mjs`, what only shows at runtime in a behavior test (`tests/behavior/`). A correction a machine cannot check reliably gets no rule; say so. Details: `CONTRIBUTING.md`, Every mistake becomes a check.

## Writing

- Markdown is one line per paragraph, list item and table row; never break a sentence at a column. `npm run check:docs` fails on a broken line, and `node scripts/check-md-wrap.mjs --fix` joins them.
- UI copy follows the Copy page (`docs/design-language/pages/foundations/copy.md`).

## Checks before done

`npm run lint`, `npm run typecheck`, `npm run check:docs`, and the tests of what changed (`test:docs`, `test:lint`, `test:format`, `test:release`, `test:behavior`). The pre-push hook runs them all; `STORYBOOK_PORT=<port>` picks a free port when a teammate holds 6008. The full list is in `CONTRIBUTING.md`, Scripts.

## Read before

| Before | Read |
|---|---|
| Changing a component's parts, props or behavior | `docs/guidelines/components.md` |
| Adding, renaming or removing anything an app imports | `docs/guidelines/public-api.md` |
| Weighing what the library should offer or block, or changing a guideline | `docs/guidelines/principles.md` |
| Any Figma or Code Connect work | `docs/guidelines/figma.md` |
| Writing or changing a page, `SKILL.md` or `site.ts` | `docs/design-language/page-template.md` |
| Writing any docs text: pages, `SKILL.md`, changelog, captions, JSDoc | `docs/guidelines/writing.md` |
| Branching, releasing, logging work on the board, or adding a component | `CONTRIBUTING.md` |
| An owner decision, or why something is the way it is | `docs/decisions.md` (a decision lands with its dated entry, and a changelog line when apps see it) |
| Changing how apps install or use the library | `README.md`, and the For Developers page |

`.claude/rules/` adds what applies to components, stories, Code Connect templates and the docs pages when such a file is opened.
