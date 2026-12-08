# CLAUDE.md

Loads at the start of every session. It holds what applies to any work here and says what to read before each kind of work; the rest loads on demand (`.claude/rules/`, by the files opened) or is read when this index says so.

## What this library is

Aperia's internal React component library (shadcn/ui + Tailwind v4 + Radix), published to npm from `dist/` and consumed by other Aperia products, notably `../aperia-ask-nanci`, Sales Portal and Titan. It is the single source of truth for UI across those apps: consumers import from `"aperia-ds5"` directly and never wrap or re-export a component.

## The repo by folder

The library is the root: `components/`, `lib/`, `hooks/` and `styles/`, built into `dist/`. `site/` is the published docs site, its pages in `site/content/` and the code that renders them in `site/src/`. `docs/` is how we work: `docs/guidelines/`, the review list and the decisions. `scripts/`, `tests/` and the `eslint-*` folders are the checks.

## Safety rules

- **Never publish without asking.** No real `npm run cc:publish`, `npm run publish:icons`, `npx figma connect publish` without `--dry-run`, or `npm publish`. Show the planned changes and the dry run output (`npm run cc:publish -- --dry-run`, `npm publish --dry-run`) first, then wait for explicit approval.
- **Figma: Enhanced is live, the original is frozen.** All Figma work and every Code Connect template targets Aperia Shadcn Library (Enhanced); never edit, publish or unpublish the original, which Ask Nanci production runs, and never rename or delete a token or variant value in Enhanced. The file keys and the rest are in `docs/guidelines/figma.md`.
- **`docs/plans/` is never committed.** It holds the lead's plans and the owner's notes (`status-notes.md`), and `.gitignore` keeps it out.
- **Branches and pushes.** Work on a short branch from `dev` (`feat/`, `fix/`, `docs/`, `chore/` or `exp/` and a lowercase name); push only when the owner asks.
- **Never edit scratch or build output by hand**, or include it in a repo-wide find-and-replace: `.team/`, `test-results/`, `storybook-static/`, `dist/`, `.claude/worktrees/`, `.git/`.

## Every mistake becomes a check

Encode a correction in the same change that makes it, as a lint rule, a docs check or a behavior test, and say so when a machine cannot check it reliably: `docs/guidelines/workflow.md#every-mistake-becomes-a-check`.

## Writing

Markdown is one line per paragraph, list item and table row, and docs text follows `docs/guidelines/writing.md`; UI copy follows the Copy page.

## Checks before done

Run the checks of what changed (`docs/guidelines/workflow.md#the-pre-push-hook` lists them); the hook runs them all before a push (`STORYBOOK_PORT=<port>` picks a free port when a teammate holds 6008).

## Read before

| Before | Read |
|---|---|
| Changing a component's parts, props or behavior | `docs/guidelines/components.md` |
| Adding, renaming or removing anything an app imports | `docs/guidelines/public-api.md` |
| Weighing what the library should offer or block, or changing a guideline | `docs/guidelines/principles.md` |
| Any Figma or Code Connect work | `docs/guidelines/figma.md` |
| Writing or changing a page, `SKILL.md` or `site.ts` | `docs/guidelines/pages.md` |
| Writing any docs text: pages, `SKILL.md`, changelog, captions, JSDoc | `docs/guidelines/writing.md` |
| A UI question: cards, color, long text, money, copy, destructive actions | The Foundations and Patterns pages in `site/content/` |
| Branching, releasing, logging work on the board, or adding a component | `docs/guidelines/workflow.md` |
| An owner decision, or why something is the way it is | `docs/decisions.md` (a decision lands with its dated entry, and a changelog line when apps see it) |
| Changing how apps install or use the library | `README.md`, and the For Developers page |

`.claude/rules/` adds what applies to components, stories, Code Connect templates and the docs pages when such a file is opened.
