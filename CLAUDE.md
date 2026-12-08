# CLAUDE.md

## What this library is

Aperia's internal React component library (shadcn/ui + Tailwind v4 + Radix), published to npm from `dist/` and consumed by other Aperia products, notably `../aperia-ask-nanci`, Sales Portal and Titan. It is the single source of truth for UI across those apps: consumers import from `"aperia-ds5"` directly and never wrap or re-export a component.

## Safety rules

- **Never publish without asking.** No real `npm run cc:publish`, `npm run publish:icons`, `npx figma connect publish` without `--dry-run`, or `npm publish`. Show the planned changes and the dry run output (`npm run cc:publish -- --dry-run`, `npm publish --dry-run`) first, then wait for explicit approval.
- **Figma: Enhanced is live, the original is frozen.** All Figma work and every Code Connect template targets Aperia Shadcn Library (Enhanced), key `uXivJU4N3R0LWu0mbimHWt`. The original, key `XERddNbyfcDl7jAmRDbgqt`, is what Ask Nanci production runs: never edit, publish or unpublish it, or publish Code Connect to it. In Enhanced, add freely but never rename or delete a token or variant value (Swap library matches by name). Before any Figma work, read [`docs/figma/README.md`](docs/figma/README.md).
- **`docs/plans/` is never committed.** It holds the lead's plans and the owner's notes (`status-notes.md`), and `.gitignore` keeps it out.

## Folder map

- **The repo by folder.** The library is the root: `components/`, `lib/`, `hooks/` and `styles/`, built into `dist/`. `site/` is the published docs site, its pages in `site/content/` and the code that renders them in `site/src/`. `docs/` is how we work: the page template, the review list, the decisions, the component model and Figma. `scripts/`, `tests/` and the `eslint-*` folders are the checks.
- `components/ui/<name>/<name>.tsx`, one folder per component, re-exported from `components/ui/index.ts` (the root barrel imports each component's file directly). A new shadcn component moves into its own folder and gets its barrel export. Each folder keeps its `index.ts` (`export * from "./<name>"`) even when nothing imports it, because shadcn code imports `@/components/ui/<name>` (the `ui` alias in `components.json`).
- `styles/base.css` holds every token, hand-authored, with no build step; it keeps only tokens, the `surface` and `control` utilities, base element rules and panel motion.
- **Subpaths.** `aperia-ds5/chart` re-exports all of recharts beside the DS5 chart parts and the chrome (`components/ui/chart/chart-defaults.tsx`, kept out of `chart.tsx` because that file is refreshed and diffed). `aperia-ds5/data-table` re-exports all of `@tanstack/react-table` beside `DataTable` and its parts. Neither goes in the root barrel: recharts exports `Label` and `Tooltip`, TanStack a `Table` type, and a star export loses to an explicit one, so `import { Label } from "aperia-ds5"` would silently become the form label. The root barrel has no chart parts. `aperia-ds5/format` holds dates, times and money.
- `components/ui/data-table/data-table.tsx` is DS-owned code built from shadcn's Data Table guide (TanStack Table v9, `useTable` with `tableFeatures`); nothing to refresh. `DataTable` is built only from its exported parts, so a hand-built table looks the same.
- Shared internals: `components/ui/dialog/content-parts.tsx` (the panel body that scrolls between header and footer, for Dialog, Alert Dialog and Sheet; `focusFirstControl`), `components/ui/sheet/own-body.ts` (opt-out for sheets that own their scroller), `lib/end-with-ellipsis.tsx` (long text, used by `Badge`, `ItemTitle`, `TableCell` and menu items; `ownsText` in `table.tsx`), `lib/menu-fit.tsx` (menu widths). `IconButton` and `FieldNote` are internal.
- `site/src/recipes/` holds the recipes the docs render (app sidebar, account menu, stat tile and the rest); not part of the package.

## Peers

`react` and `react-dom` (`^19.0.0`), `recharts` and `@tanstack/react-table` are **peer** dependencies (and dev dependencies), never `dependencies`. A second copy in the app breaks silently: React hooks fail with "Invalid hook call", recharts loses its context (tooltips and axes), and TanStack column types stop matching. Components use the React 19 style (`ref` as a prop, no `forwardRef`).

## Conventions

- **Few components.** A component is added or kept only when many apps need it and it is Aperia-specific or hard to get right. What shadcn covers ships no component; an Aperia composition of parts is a recipe or docs example. Pattern components (`ListToolbar`, `SortControl`, `ListPager`, `SortableList`, `FileDrop`, `ReasonTooltip`, `SheetForm`, `MoneyInput`, `FilePicker`, the app shell) are the exception; add one only when every app needs it or its behavior is hard to get right. Do not `shadcn add` a removed component back without a real use in an app.
- **Component APIs follow [`docs/component-model.md`](docs/component-model.md)**: Shell, Pattern, Compound and Control, closed at the ends and open in the middle; behavior through context, never a check of a child's type. It is our guideline, not a public page.
- **shadcn code is changed in place**, each change marked `// Aperia:`.
- **Apps use components as shipped**, adjusting only through props and `className` (layout, not a new look). A look lives in the component's classes, not in `data-slot` CSS, so `className` still overrides it through `cn()`.
- **Fixes go in the component**, so plain usage works in every app; never patch an example or ask apps to add classes.
- **Edges are `ring-[0.5px]`, no border**; focus and invalid are `inset-ring-1` plus a 3px `ring` halo, so nothing shifts. Toggle `outline`, Badge, Input OTP slots and the Switch track keep a border.
- **Shell parts** keep shadcn-style names (`TopBar`); the `App` prefix marks Aperia's packaged shell parts (`AppMain`, `AppPane`). A shell part ships only when it holds behavior: `SidebarSearch` and `SidebarNotifications` (`components/ui/sidebar/sidebar-entries.tsx`), `TopBarSearch`.
- **Tokens are shadcn's names with Aperia's values**, no extra brand token. Apps set only their chart palette and their own status colors.
- **Markdown is one line per paragraph, list item and table row.** Never break a sentence at a column; the editor wraps it on screen (`.vscode/settings.json` turns Word Wrap on for Markdown). `npm run check:docs` fails on a broken line, and `node scripts/check-md-wrap.mjs --fix` joins them.

## Commands and checks

- `npm run test:behavior` checks each component's `## Behavior` sentences against its stories (`tests/behavior/<dir>.spec.ts`; an unfixed bug is a `test.fail` tagged `@known-bug`). `npm run test:a11y` runs axe on every story against `tests/a11y/baseline.json`. Tests start their own Storybook on 6008; `STORYBOOK_PORT=<port>` picks a free one when another teammate holds it.
- `npm run check:docs` checks the pages, `npm run test:docs` the checker's own cases, `npm run test:lint` the lint rules. `node scripts/component-docs.mjs <dir>` regenerates a component file's generated part (`--check` fails when stale). `node scripts/sidebar-order.mjs --check` holds `site.ts`, the sidebar and the pages together.
- `.githooks/pre-push` is on through `npm install` or `npm run hooks`; `SKIP_BEHAVIOR=1 git push` skips its behavior tests. The README's Tests section has the rest.
- After changing the skill: `claude plugin validate .` and `claude plugin validate plugins/aperia-ds5`.

## Every mistake becomes a check

Encode a correction in the same change that makes it, with a passing and a failing case and a message that says what to do instead:
- Code: ESLint. `eslint.config.mjs` wires the rules; a custom rule lives in `eslint-rules/` with its cases in `eslint-rules/rules.test.mjs`. A rule apps need goes in `eslint-config/index.mjs`, tested in `eslint-config/config.test.mjs`; a custom rule it uses ships through package.json `files`.
- Pages: `scripts/check-docs.mjs`, cases in `scripts/check-docs.test.mjs`. A check with findings on today's pages starts as a warning in `CORRECTION_LEVEL` and turns to an error once they are fixed.
- What only shows when a component runs: a behavior test in `tests/behavior/`.
- A correction a machine cannot check reliably gets no rule; say so.

## Writing docs

The pages in `site/content/` are the design-language documentation and the one source of truth for it, written for designers, POs and PMs first and agents second. Before writing or changing a page, `SKILL.md` or `site.ts`, read [`site/CLAUDE.md`](site/CLAUDE.md) and [`page-template.md`](docs/page-template.md). Check every rule before writing it:
- The heading is a short imperative, 6 words or fewer, starting with a verb ("Keep one scroll").
- One idea per rule. The condition goes in the body ("When a list has more than 10 items, …"), never the heading.
- The Do and Don't show exactly what the heading says, in general words.
- Principles name no token and hold for the subject in general, never one scenario.
- UI copy follows the Copy page (Aperia's UI Style Guide V4.3).

Values live only in `styles/base.css`; rules live on exactly one page; this file and the README link pages rather than restate them. Change the pages and `SKILL.md` in the same change as the code they describe.

## Branches, releases and decisions

- **Branches.** `main` is the latest release: the docs deploy from it, and every release on it is tagged `vX.Y.Z`. `dev` is where finished work lands; it passes the pre-push checks at every merge. Work happens on short branches from `dev`, named for the change (`feat/<name>`, `fix/<name>`, `docs/<name>`, `chore/<name>`), and merges back when done. An experiment not ready for a release lives on `exp/<name>` from `dev` and takes `dev` in often. A release merges `dev` into `main`; a fix to a released version branches from its tag. The pre-push hook rejects any other branch name. Push only when the owner asks.
- **Versions.** On 0.x a breaking change bumps the middle number (0.4.2 → 0.5.0) and a patch holds fixes only, since npm's `^0.4.0` takes every 0.4.x; from 1.0 a breaking change bumps the first. A prerelease goes under its own npm tag, never `latest`: `0.5.0-beta.1` to try the next release before it is official (`--tag beta`, installed with `aperia-ds5@beta`), `0.5.0-exp.1` for an experiment (`--tag experimental`). The official release after a beta is `0.5.0`, not `0.5.1`. `npm run release` runs `scripts/check-release.mjs` (version, changelog, branch, clean tree), every pre-push check and `npm publish --dry-run`, then stops for the owner; `prepublishOnly` runs the same checks, so a real `npm publish` cannot skip them.
- **Tracking.** GitHub project #8 (Aperia DS5) holds the status of work that waits: the owner's decisions, requests and bugs from apps, and release themes, each an issue from a template (Bug, Enhancement, Decision). A change made and finished in one session needs no issue first; at the session's end it is logged as Done under the version it ships in (a milestone such as `0.5.0`), naming its merge commit. Work is planned by version, not by sprint. Close an issue when its change merges into `dev`, since GitHub closes one by itself only from `main`. A bug records its lesson: the check that now catches it. `docs/plans/` holds design thinking, not status.
- An owner decision lands in the same change as its dated entry in [`docs/decisions.md`](docs/decisions.md) and, when apps see it, a line under Unreleased in `CHANGELOG.md`.
- Scratch and build output is never edited by hand and is left out of any repo-wide find-and-replace: `.team/`, `test-results/`, `storybook-static/`, `dist/`, `.claude/worktrees/` and `.git/`.

## Where things live

- Docs pages, how they are built and reviewed: [`site/CLAUDE.md`](site/CLAUDE.md)
- Writing standard for pages: [`docs/page-template.md`](docs/page-template.md)
- Agent skill: [`plugins/aperia-ds5/skills/design/SKILL.md`](plugins/aperia-ds5/skills/design/SKILL.md); apps read the pages from `https://aperia-ds5.vercel.app/llms.txt`, deployed from `main`, so keep `main` true to the latest release
- Figma library, audit model, tokens in Figma, Code Connect detail: [`docs/figma/README.md`](docs/figma/README.md)
- Dated decisions and their reasons: [`docs/decisions.md`](docs/decisions.md)
- Removed components and their replacements: `CHANGELOG.md` (0.4.0, Removed) and `eslint-config/index.mjs`
- Install, theming, package exports and app lint rules: `README.md`
