# Contributing

How to work in this repo: where things live, how to run and check it, how branches and releases work, and how to add a component, a story or a page. Using aperia-ds5 in an app is in [`README.md`](../../README.md) and on the docs site.

## Set up

Node.js 20+ and npm 10+.

```bash
npm install                      # installs deps, builds dist/ and turns on the pre-push hook, via prepare
npx playwright install chromium  # once, for the behavior tests and the accessibility scan
npm run dev                      # Storybook at http://localhost:6006
```

| Built with | For |
|---|---|
| [React 19](https://react.dev/) | UI runtime |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling |
| [shadcn/ui](https://ui.shadcn.com/) | Component primitives |
| [Storybook 10](https://storybook.js.org/) | Component development and documentation |
| [tsup](https://tsup.egoist.dev/) | Library build |
| [Figma Code Connect](https://github.com/figma/code-connect) | Figma ↔ code mappings |

## Where things live

| Path | What it is |
|---|---|
| `components/ui/<name>/` | One folder per component: `<name>.tsx`, its stories, its `index.ts` (`export * from "./<name>"`, kept even when nothing imports it, because shadcn code imports `@/components/ui/<name>`), and its Code Connect template `<name>.figma.ts` |
| `components/ui/index.ts` | The root barrel; it imports each component's file directly |
| `styles/base.css` | Every token, hand-authored, with no build step; it keeps only tokens, the `surface` and `control` utilities, base element rules and panel motion |
| `lib/` | The helpers behind `aperia-ds5/format`, `aperia-ds5/list` and `aperia-ds5/utils`, and shared internals |
| `eslint-rules/`, `eslint-app/` | The repo's own lint rules, and the config apps use (`aperia-ds5/eslint`) |
| `tests/behavior/`, `tests/a11y/` | Behavior tests and the accessibility scan |
| `scripts/` | The checks, the docs build and the release check |
| `plugins/aperia-ds5/skills/design/SKILL.md` | The agent skill apps install |
| [`docs/guidelines/`](principles.md) | How we build and work on the library: [`workflow.md`](workflow.md) (this file: setup, checks, branches, releases, adding a component), [`pages.md`](pages.md) (how a docs page is built), [`principles.md`](principles.md) (its purpose and guards), [`components.md`](components.md) (how a component is built), [`public-api.md`](public-api.md) (how what apps import is named, exported and retired), [`figma.md`](figma.md) (the Figma library and Code Connect), [`writing.md`](writing.md) (how the docs are written) |
| [`docs/decisions.md`](../decisions.md) | The owner's dated decisions, each with its reason |
| `site/src/` | The docs site: the pages in `pages/`, the Storybook files that render them, recipes in `recipes/` |
| `.claude/rules/` | Instructions Claude Code loads when it opens matching files |

Shared internals: `components/ui/dialog/content-parts.tsx` (the panel body that scrolls between header and footer, for Dialog, Alert Dialog and Sheet; `focusFirstControl`), `components/ui/sheet/own-body.ts` (opt-out for sheets that own their scroller), `lib/end-with-ellipsis.tsx` (long text, used by `Badge`, `ItemTitle`, `TableCell` and menu items; `ownsText` in `table.tsx`), `lib/menu-fit.tsx` (menu widths). `IconButton` and `FieldNote` are internal. `components/ui/data-table/data-table.tsx` is the library's own, built from shadcn's Data Table guide (TanStack Table v9), with nothing to refresh; `DataTable` is built only from its exported parts.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Storybook dev server |
| `npm run build:lib` | Compile the library to `dist/` (ESM and types), and write the design pages the package ships into `dist/docs/` (`scripts/llms-txt.mjs --package`) |
| `npm run build:storybook` | Build Storybook for static deployment |
| `npm run lint` | ESLint (hooks, accessibility, unknown Tailwind classes and the rules in `eslint-rules/`) |
| `npm run typecheck` | TypeScript check of the library, the docs and the tests |
| `npm run check:case` | Import paths match the files' case |
| `npm run check:docs` | The pages against the page standard, the house-style words in `README.md` and `SKILL.md`, the hosted files `llms.txt` lists, `SKILL.md`'s links, one line per Markdown paragraph, every link to a repo file and heading, each `.claude/rules` file a short pointer (`scripts/check-rules.mjs`), the guides free of history and repeated sentences (`scripts/check-guidelines.mjs`), and the code samples in `README.md` and the For Developers page against the app lint config (`scripts/check-readme-samples.mjs`) |
| `npm run test:docs` | Tests of the docs checks |
| `npm run test:lint` | Tests of the lint rules and the app config |
| `npm run test:release` | Tests of the branch, release and root-file rules, and of the packed docs |
| `npm run test:format` | Tests of `aperia-ds5/format` |
| `npm run test:list` | Tests of the filter model behind `aperia-ds5/list` |
| `npm run test:behavior` | Behavior tests in Chromium against Storybook (`-- <file>` runs one file) |
| `npm run test:known-bugs` | List the behavior tests of known bugs |
| `npm run test:a11y` | Accessibility scan: axe on every story, against `tests/a11y/baseline.json` |
| `npm run format` | Prettier |
| `npm run hooks` | Turn on the pre-push hook for this checkout (`npm install` does it too) |
| `npm run release` | Check a release and dry-run `npm publish`; publishes nothing |
| `npm run cc:publish` | Publish the Code Connect templates to Figma (`-- --dry-run` lists them) |
| `npm run cc:audit` | Print a check of every template's Figma property names, to run in the Figma file |
| `npm run generate:icons`, `npm run publish:icons` | Regenerate and publish the icon templates (needs `FIGMA_ACCESS_TOKEN` in `.env.local`) |

`node scripts/component-docs.mjs <dir>` regenerates the generated part of a component's page (`--check` fails when stale). `node scripts/sidebar-order.mjs --write` writes the sidebar order from `site.ts` into `.storybook/preview.tsx` (`npm run storybook` runs it first; `check:docs` runs `--check`). After changing the skill, run `claude plugin validate .` and `claude plugin validate plugins/aperia-ds5`.

## Tests

The behavior tests (`tests/behavior/<component>.spec.ts`, one per component folder) check what a component's page says it does in its `## Behavior` section. Each test's title is one of those sentences, so a failing test names the sentence that stopped being true. They open the real stories by id; a state no story shows has a test-only story in `tests/behavior/stories`, which stays out of the sidebar and the docs. A known bug not fixed yet has a test of the correct behavior marked as an expected failure (`test.fail`, tagged `@known-bug`): the suite is green while the bug is there, and goes red when the bug is fixed and the marker stays.

Each run builds a static Storybook (about 11 seconds) and serves it on port 6008, unless a Storybook already answers there, which it uses as it is (a dev server on 6008 works, but its hot reload can fail a test that is running); `STORYBOOK_PORT=<port>` picks another port when a teammate holds it. The whole suite takes about 40 seconds.

The accessibility scan (about 80 seconds) runs axe on every story. `tests/a11y/baseline.json` lists, per story, the rules it breaks today, so the scan fails only on a new violation. After a fix, `UPDATE_A11Y_BASELINE=1 npm run test:a11y` rewrites the baseline.

## Every mistake becomes a check

A correction lands in the same change as a check that would have caught it, with a passing and a failing case and a message that says what to do instead:
- Code: ESLint.
  - A rule only this repo needs goes in `eslint.config.mjs`, in the block whose `files` scope fits the code it guards (`components/**` for library code, the stories, the docs' examples). A custom rule lives in `eslint-rules/`, with its cases in `eslint-rules/rules.test.mjs`.
  - A rule apps need goes in `eslint-app/index.mjs` (`aperia-ds5/eslint`), tested in `eslint-app/config.test.mjs`, and a custom rule it uses ships through `package.json` `files`. An error there is for a broken result or a control's look ([`docs/guidelines/principles.md`, Purpose](principles.md#purpose)); a choice an app may make on purpose is a warning. A rule whose pattern has valid uses in an app stays out: the repo's `no-hand-built-control` does, because a raw `<button>` has valid uses in an app.
  - A removed prop or export goes in `ds5Syntax`, `REMOVED` or `DEPRECATED` there, as [`docs/guidelines/public-api.md`](public-api.md) says.
- Pages: `scripts/check-docs.mjs`, with its cases in `scripts/check-docs.test.mjs`. `CORRECTION_LEVEL` in that file holds each check's level. A check with findings on today's pages starts as a warning and turns to an error once they are fixed.
- What only shows when a component runs: a behavior test in `tests/behavior/`.
- A correction a machine cannot check reliably gets no rule; say so.

To find out whether a check exists, search `eslint-rules/` and `eslint-app/index.mjs` for the rule, and `CORRECTION_LEVEL` and the check names in `scripts/check-docs.mjs` for a page rule.

## The pre-push hook

Before each push, `.githooks/pre-push` checks the branch names and that the repo root holds no stray file, then runs `lint`, `typecheck`, `check:case`, `check:docs`, `test:docs`, `test:lint`, `test:release`, `test:format`, `test:list` and `test:behavior`, in that order, stopping at the first that fails. It takes about a minute. `npm install` or `npm run hooks` turns it on for this checkout (both set `core.hooksPath` in this checkout's own git config; `scripts/install-hooks.mjs` acts only in this checkout, so an app installing aperia-ds5 never has its git changed). `SKIP_BEHAVIOR=1 git push` skips the behavior tests and says so; `git push --no-verify` skips the hook. The accessibility scan is not in the hook: it would double the wait.

GitHub runs the same hook on every push and pull request to `dev` and `main` (`.github/workflows/checks.yml`), so a push from another machine or with `--no-verify` is still checked; change the checks in the hook, never in the workflow. GitHub also builds the docs site as Vercel does, so a page that would break the deploy fails before it reaches `main`.

## Branches

`main` is the latest release: the docs deploy from it, and every release on it is tagged `vX.Y.Z`. `dev` is where finished work lands; it passes the pre-push checks at every merge. Work happens on short branches from `dev`, named for the change (`feat/<name>`, `fix/<name>`, `docs/<name>`, `chore/<name>`), and merges back when done. An experiment not ready for a release lives on `exp/<name>` from `dev` and takes `dev` in often. A release merges `dev` into `main`; a fix to a released version branches from its tag. The pre-push hook rejects any other branch name. Push only when the owner asks.

## Versions and releases

On 0.x a breaking change bumps the middle number (0.4.2 → 0.5.0) and a patch holds fixes only, since npm's `^0.4.0` takes every 0.4.x; from 1.0 a breaking change bumps the first. A prerelease goes under its own npm tag, never `latest`: `0.5.0-beta.1` to try the next release before it is official (`--tag beta`, installed with `aperia-ds5@beta`), `0.5.0-exp.1` for an experiment (`--tag experimental`). The official release after a beta is `0.5.0`, not `0.5.1`.

To release:
1. Merge `dev` into `main`. Bump `package.json`'s `version` (and the lockfile's), and rename `## [Unreleased]` in `CHANGELOG.md` to `## <version>`, with an empty `## [Unreleased]` above it. Commit. The docs' version needs nothing more: `scripts/llms-txt.mjs` reads it from `package.json` into `llms.txt`.
2. `npm run release`: `scripts/check-release.mjs` fails when the version is not one step after the last tag, when the changelog lists a Breaking change on a 0.x patch, when Unreleased still lists entries, or when the release is not on a clean `main`. Then every pre-push check runs, then `npm publish --dry-run`. Nothing is published.
3. With the owner's approval: `npm publish`, `git tag v<version>`, and push `main` and the tag.

To try the next release first, publish a beta:
1. Branch `chore/<version>` from `dev`, such as `chore/0.5.0-beta.1`. Change only `package.json`'s `version` and the lockfile, since the changelog's entries stay under Unreleased. Merge it into `dev`.
2. Dry-run it from `dev` with `npm run release --tag=beta`. The tag goes before any `--`: `npm run release -- --tag beta` hands the flag to the script's last command instead, and the check then fails because the prerelease would go under `latest`. The prerelease is checked against Unreleased, from any branch, and nothing is published.
3. With the owner's approval: `npm publish --tag beta`. Apps install it with `aperia-ds5@beta`. The next beta bumps the last number (`0.5.0-beta.2`); the release itself is `0.5.0`.

A prerelease can go out from any branch. `npm publish` runs the same checks first (`prepublishOnly`), so it cannot skip them. It then runs `prepare`, whose `build:lib` writes the version's pages into `dist/docs/`, and `scripts/check-release.mjs` fails when the package would lack `dist/docs/llms.txt` or a page it lists.

## The changelog

Entries go under `## [Unreleased]` in `CHANGELOG.md`, in the sections `### New`, `### Changed` and `### Fixed`, one bullet each that starts with a bold name: `- **Table:** what changed, for an app's reader.` A change that breaks an app starts `- **Breaking: <what>** …`, as the 0.4.2 entries for `noun` and `starts` do, under `### Changed`. A release that removes exports adds a `| Removed | Use instead |` table under `### Changed`, as 0.4.0 does. The release check reads that word (`hasBreaking` in `scripts/release-rules.mjs`): on 0.x it allows the entry only in a middle-number release, and the entry says what the app deletes or changes.

## Tracking and decisions

GitHub project #8 (Aperia DS5) holds the status of work that waits: the owner's decisions, requests and bugs from apps, and release themes, each an issue from a template (Bug, Enhancement, Decision). A change made and finished in one session needs no issue first; at the session's end it is logged as Done under the version it ships in (a milestone such as `0.5.0`), naming its merge commit. Work is planned by version. Close an issue when its change merges into `dev`, since GitHub closes one by itself only from `main`. A bug records its lesson: the check that now catches it.

An owner decision lands in the same change as its dated entry in [`docs/decisions.md`](../decisions.md) and, when apps see it, a line under Unreleased in `CHANGELOG.md`.

## Testing the docs

Before and after any change that moves, merges or rewrites the instruction docs (`CLAUDE.md`, `docs/guidelines/`, `.claude/rules/`), a fresh agent answers the questions below and the result is compared with the baseline. A change that scores below the baseline is reverted or fixed before it is committed. This is an agent's reading, not a machine check, so it is a required step rather than part of the pre-push hook.

How to run it: start an agent with no context of the change, give it the questions without the answer column, tell it to skip this section, to open `CLAUDE.md` from disk and follow its pointers, and to answer each question with the rule quoted and its file and line. Record how many answers match, its tool calls, the words it read, any read cut off for size, and every place it found unclear or contradictory.

| # | Question | The answer, and its home |
|---|---|---|
| 1 | Do a record's contacts in a sheet go in a card? A form's fields? | Contacts yes, fields no: `site/content/components/card.md` |
| 2 | "Remove Tag" and "Delete Project": which takes the destructive color? | Delete Project only, since a tag can be added back: `site/content/patterns/confirmations-and-delete.md` |
| 3 | A 12-line comment in a list, a long email in a table cell? | Three lines, "…", Show More; one line, "…": `site/content/foundations/screen-sizes.md` |
| 4 | Negative amounts in red: who decides? | The app: `site/content/foundations/money-and-numbers.md`, and `docs/guidelines/principles.md#rules-hold` |
| 5 | How is an `aria-label` such as "more actions" cased? | Title Case, "More Actions": `site/content/foundations/copy.md`, linted by `aperia/name-title-case` |
| 6 | The sidebar's header button is 32px: are all controls? | No, a decision covers what it names: `docs/guidelines/principles.md#rules-hold` |
| 7 | May an app build its own filter UI? | Yes, from the parts and the guidance: `docs/guidelines/principles.md#purpose` |
| 8 | Field turns its label red, against Color's one job per color: what changes? | The component: `docs/guidelines/principles.md#rules-hold` |
| 9 | How is a prop removed? | Deprecated first, removed in a later middle version, with a `ds5Syntax` entry: `docs/guidelines/public-api.md#retiring-a-name` |
| 10 | May an app wrap `Button` in its own and re-export it? | No: `CLAUDE.md#what-this-library-is`, and `site/content/get-started/for-developers.md` |
| 11 | What may a page's lead hold, and how long is it? | Purpose, at most three sentences, no looks or links: `docs/guidelines/pages.md#lead` |
| 12 | How is a rule written, and how is it cited from another page? | Imperative heading that starts with a verb, no number, cited by page and name: `docs/guidelines/pages.md#rules` |
| 13 | When does a page get an Anatomy, and when a wireframe? | Only for parts users name; a wireframe only with no component to show: `docs/guidelines/pages.md#the-shared-page-format` and `docs/guidelines/pages.md#the-storybook-side` |
| 14 | What does each review state mean, and how is a page marked reviewed? | `docs/guidelines/pages.md#the-review-list-the-gate-and-the-status-page` |
| 15 | How are live examples attached to a page? | Keyed by heading in the examples file the `.mdx` imports: `docs/guidelines/pages.md#the-storybook-side` |
| 16 | "People" or "users"? Checked? | "Users", `people-user`: `docs/guidelines/writing.md#aperia-writing-standards` |
| 17 | May a page credit another design system? | No, `reference-credit`: `docs/guidelines/writing.md#aperia-writing-standards` |
| 18 | A mistake was found: where does its check go, at what level, and how does it run? | `docs/guidelines/workflow.md#every-mistake-becomes-a-check` |
| 19 | A breaking change to try before release: version, npm tag, dry run, stop point? | `0.5.0-beta.N`, `beta`, `npm run release --tag=beta`, stop before publishing: `docs/guidelines/workflow.md#versions-and-releases` |
| 20 | Adding a component: which files, in which order? | `docs/guidelines/workflow.md#adding-a-component` |
| 21 | Which Figma file does Code Connect target, which is frozen, and what does a template import from? | Enhanced; the original; `"aperia-ds5"`: `docs/guidelines/figma.md` |
| 22 | What does an app's root need for Light and Dark mode in Next.js? | `ThemeProvider`, and `suppressHydrationWarning` on `<html>`: `site/content/get-started/for-developers.md` |

Baseline, before the page template and this file moved into `docs/guidelines/`: 22 of 22 answers match, about 21 tool calls, about 19,000 words read, no read cut off, and 6 answers (1 to 5, 22) found only by searching the pages, since no pointer names the page that holds them.

After the move, `path#heading` pointers and the history, repeat and rule-length checks: 22 of 22 match, 20 tool calls, about 15,000 words read, no read cut off, and the same answers (1 to 5) found only by searching the pages.

## Adding a component

A component is added only when many apps need it and it is Aperia-specific or hard to get right ([`docs/guidelines/components.md`, Conventions](components.md#conventions)). Then, in order:
1. Scaffold it with the `shadcn` CLI, and move it into `components/ui/<name>/<name>.tsx`, with an `index.ts` beside it.
2. Re-export it from `components/ui/index.ts`.
3. Add its stories, titled `Components/<Group>/<Name>` (see Stories).
4. Add its entry in `site/src/site.ts`, with its group.
5. Add its `.mdx`, `site/src/components/<name>.mdx`, that attaches the stories with `<Meta of>`, and its examples file, `site/src/examples/<name>.tsx`.
6. Run `node scripts/component-docs.mjs <name>`, which writes its page, `site/content/components/<name>.md`, and write the lead above the marker line.
7. Add its entry to `docs/review.json` as `no-guidance`. Once the guidance is written to [`pages.md`](pages.md), add the page to `site/src/converted-pages.json` and set its state to `unreviewed`.
8. Run `node scripts/sidebar-order.mjs --write`, which writes the sidebar order into `.storybook/preview.tsx` (`npm run storybook` runs it too).
9. Write its behavior test, `tests/behavior/<name>.spec.ts`, once its page has a Behavior section.
10. Run `npm run build:lib` and `npm run check:docs`.
11. Add a `<name>.figma.ts` Code Connect template beside it when the component has a Figma component ([`docs/guidelines/figma.md`](figma.md)).

**Refreshing from shadcn:** `npx shadcn@latest add <name> --overwrite` writes to `components/ui/<name>.tsx`, the wrong place. Diff it against `components/ui/<name>/<name>.tsx`, update the real file where it differs, keep every `// Aperia:` change, then delete the stray.

## Stories

- Import the component from its own file (`./button`), and another component by its relative path (`../button/button`), never from `aperia-ds5` or `@/components/ui/<name>`.
- Title a component's stories `Components/<Group>/<Name>`, the group from its entry in `site.ts`. A pattern component's stories are `Pattern Components/<Name>`, tagged `!dev`. A component with a guide page attaches its docs through its `.mdx` (`<Meta of>`), so its stories drop `autodocs`.
- Export a `Default` story, then one per variant, `Disabled` and a `Sizes` composite where they exist, an interactive story for an overlay (with `render:`), and a composed story for a component with parts.
- Give every controllable prop an `argTypes` control (`select` with every option for a union, `boolean`, `text`, `number`), but none for a callback. A `render:` story destructures the args it uses, so the controls change what renders. Set meta-level `args` so `Default` shows something real.
- Read the component's file before writing its story; never guess its API. Real-world content, no filler, and no Figma links (those belong in Code Connect).

## Design tokens

Every token is a CSS custom property in `styles/base.css` (`:root` for light, `.dark` for dark). Edit it and run `npm run build:lib`; there is no token pipeline. Tokens are shadcn's names with Aperia's values.

## The docs and the agent skill

The pages in `site/content/` are the design-language documentation and its one source of truth. Read [`pages.md`](pages.md) before writing or changing a page, `SKILL.md` or `site.ts`, and [`docs/guidelines/writing.md`](writing.md) before writing any docs text.

`aperia-ds5:design` is the design skill apps install: the `design` skill of the `aperia-ds5` Claude Code plugin in this repo's marketplace (`.claude-plugin/marketplace.json`, plugin in `plugins/aperia-ds5`). Its one file, `plugins/aperia-ds5/skills/design/SKILL.md`, holds what only agents need and reads the pages the installed package ships, falling back to the docs site. The Storybook build writes [`llms.txt`](https://aperia-ds5.vercel.app/llms.txt) (the index, with the aperia-ds5 version from `package.json` that the pages describe), `llms-full.txt` and every page as Markdown under `/llms/` (`scripts/llms-txt.mjs`). Storybook draws its pages with JavaScript, so `scripts/readable-site.mjs` then points the built `index.html` at that text, with a note that only a reader without JavaScript gets, and its `--check` fails the build when that reader can no longer get from `index.html` to a page; each docs page links its own Markdown as View as Markdown.

The plugin has no `version`, so every commit to `main` is a new `SKILL.md`. Vercel deploys `main`, so a page change reaches every app's agents with the deploy; apps with `autoUpdate` pick the skill up within a session and load it at the next launch (or `/reload-plugins`), with no npm release. The npm package ships `SKILL.md`, the plugin manifest and the pages of its own version in `dist/docs/` (`llms.txt` and `llms/`, linked by relative path, without `llms-full.txt`), so an app's agent reads the pages that match its installed aperia-ds5. Keep `package.json`'s `version` on `main` at the release the pages describe, since `llms.txt` states it.

`npx aperia-ds5 init` also removes the rc.1 link `.claude/skills/aperia-app-design` from an app, which would load the skill twice.
