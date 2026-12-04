# aperia-ds5

Aperia design system — UI component library built on React 19, Tailwind CSS v4, and shadcn/ui.

> **Coding agents:** in an app that uses aperia-ds5, run `npx aperia-ds5 init` once in its root, then read
> `node_modules/aperia-ds5/plugins/aperia-ds5/skills/design/SKILL.md` before building, changing or reviewing any UI.
> It has you read the design pages live from <https://aperia-ds5.vercel.app/llms.txt>.

## Tech Stack

| | |
|---|---|
| [React 19](https://react.dev/) | UI runtime |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling |
| [shadcn/ui](https://ui.shadcn.com/) | Component primitives |
| [Storybook 10](https://storybook.js.org/) | Component development and documentation |
| [tsup](https://tsup.egoist.dev/) | Library build |
| [Figma Code Connect](https://github.com/figma/code-connect) | Figma ↔ code mappings |

---

## Contributing (working inside this repo)

**Requirements:** Node.js 20+, npm 10+

```bash
npm install                      # installs deps, builds dist/ and turns on the pre-push hook, via prepare
npx playwright install chromium  # once, for the behavior tests and the accessibility scan
npm run dev                      # start Storybook at http://localhost:6006
```

### Scripts

| Script | Description |
|---|---|
| `npm run dev` | Storybook dev server |
| `npm run build:lib` | Compile library → `dist/` (ESM + types) |
| `npm run build:storybook` | Build Storybook for static deployment |
| `npm run lint` | ESLint (hooks, accessibility, unknown Tailwind classes and the local rules in `eslint-rules/`) |
| `npm run test:lint` | Test the local ESLint rules and the shareable app config |
| `npm run test:release` | Test the branch-name and release rules (`scripts/release-rules.mjs`) |
| `npm run format` | Prettier |
| `npm run typecheck` | TypeScript check of the library, the docs and the tests (no emit) |
| `npm run check:docs` | Check the design pages against the page standard, the hosted files `llms.txt` lists, and `SKILL.md`'s links |
| `npm run test:docs` | Test the docs checks |
| `npm run test:format` | Tests of `aperia-ds5/format` (`lib/format.test.mjs`) |
| `npm run test:behavior` | Behavior tests of the components, in Chromium against Storybook (`-- <file>` runs one file) |
| `npm run test:known-bugs` | List the behavior tests of known bugs, which fail until the bug is fixed |
| `npm run test:a11y` | Accessibility scan: axe on every story, against `tests/a11y/baseline.json` |
| `npm run hooks` | Turn on the pre-push hook for this checkout (`npm install` does it too) |
| `npm run release` | Check a release and dry-run `npm publish`; publishes nothing (see Releasing) |
| `npm run cc:publish` | Publish all Code Connect templates to Figma |
| `npm run cc:audit` | Print a check of every Code Connect template's Figma property names, to run in the Figma file |
| `npm run generate:icons` | Regenerate the icon Code Connect templates from Figma (needs `FIGMA_ACCESS_TOKEN` in `.env.local`) |
| `npm run publish:icons` | Publish the icon Code Connect templates to Figma |

### Tests

The behavior tests (`tests/behavior/<component>.spec.ts`, one per component folder) check what a component's page says it does in its `## Behavior` section (`docs/design-language/pages/components/<component>.md`). Each test's title is one of those sentences, so a failing test names the sentence that stopped being true. They open the real stories by id; a state no story shows has a test-only story in `tests/behavior/stories`, which stays out of the sidebar, the docs pages and the generated docs. A known bug that is not fixed yet has a test of the correct behavior marked as an expected failure (`test.fail`, tagged `@known-bug`): the suite is green while the bug is there, and goes red when the bug is fixed and the marker stays. `npm run test:known-bugs` lists them.

Each run builds a static Storybook (about 11 seconds) and serves it on port 6008, unless a Storybook already answers there, which it uses as it is (a dev server on 6008 works, but its hot reload can fail a test that is running); `STORYBOOK_PORT=<port>` picks another port. The whole behavior suite takes about 40 seconds.

The accessibility scan (`npm run test:a11y`, about 80 seconds) runs axe on every story. `tests/a11y/baseline.json` lists, per story, the rules it breaks today, so the scan fails only on a new violation. After a fix, `UPDATE_A11Y_BASELINE=1 npm run test:a11y` rewrites the baseline.

### Pre-push hook

Before each push, `.githooks/pre-push` checks the names of the branches being pushed and that the repo root holds no stray file (`main`, `dev`, or `feat/`, `fix/`, `docs/`, `chore/` or `exp/` and a lowercase name), then runs `lint`, `typecheck`, `check:case`, `check:docs`, `test:docs`, `test:lint`, `test:release`, `test:format` and `test:behavior`, in that order, and stops at the first that fails, naming it. It takes about a minute. `npm install` turns it on for this checkout (`prepare` runs `scripts/install-hooks.mjs`, which acts only when npm runs in this checkout itself, so an app installing aperia-ds5 never has its git changed), and so does `npm run hooks`; both set `core.hooksPath` in this checkout's own git config. `SKIP_BEHAVIOR=1 git push` skips the behavior tests and says so; `git push --no-verify` skips the hook. The accessibility scan is not in the hook: it would double the wait. GitHub runs the same hook on every push and pull request to `dev` and `main` (`.github/workflows/checks.yml`), so a push from another machine or with `--no-verify` is still checked; change the checks in the hook, never in the workflow. GitHub also builds the docs site as Vercel does (`npm run build:storybook`, with its contract check), so a page that would break the deploy fails before it reaches `main`.

### Releasing

Branches and the version rule are in `CLAUDE.md` (Branches, Versions). To release:

1. Merge `dev` into `main`. Bump `package.json`'s `version` and SKILL.md's version line, and rename `## [Unreleased]` in `CHANGELOG.md` to `## <version>`, with an empty `## [Unreleased]` above it. Commit.
2. `npm run release`: `scripts/check-release.mjs` fails when the version is not one step after the last tag, when the changelog lists a Breaking change on a 0.x patch (it needs the middle number), when Unreleased still lists entries, or when the release is not on a clean `main`. Then every pre-push check runs, then `npm publish --dry-run`. Nothing is published.
3. With the owner's approval: `npm publish`, `git tag v<version>`, and push `main` and the tag.

A prerelease can go out from any branch, checked against Unreleased, under its own npm tag: a beta of the next release (`0.5.0-beta.1`) with `npm publish --tag beta`, which apps try with `npm i aperia-ds5@beta`, and an experiment (`0.5.0-exp.1`) with `npm publish --tag experimental`. The check refuses a prerelease under `latest`. The official release after `0.5.0-beta.N` is `0.5.0`. `npm publish` runs the same checks first (`prepublishOnly`).

### Adding a new component

1. Scaffold with the `shadcn` CLI
2. Move into `components/ui/<name>/<name>.tsx`, with an `index.ts` beside it (`export * from "./<name>"`) so shadcn's `@/components/ui/<name>` imports resolve
3. Re-export from `components/ui/index.ts`
4. Add its stories, titled `Components/<Group>/<Name>`, and its entry in `docs/design-language/site.ts`; paste the order from `node scripts/sidebar-order.mjs` into `.storybook/preview.tsx`
5. Run `node scripts/component-docs.mjs`, which writes its skill file, `docs/design-language/pages/components/<name>.md`; write its lead above the marker line, then run `npm run check:docs`
6. Run `npm run build:lib`
7. Optionally add a `<name>.figma.ts` Code Connect template beside it

### Design tokens

All tokens are CSS custom properties defined directly in `styles/base.css` (`:root` for light, `.dark` for dark mode). Edit that file and run `npm run build:lib` — no token pipeline or code generation needed.

### Figma Code Connect

Each Figma component maps to one template, `<kebab-name>.figma.ts`, beside its code component in `components/ui/<name>/`. A template reads the selected instance's properties and returns a `figma.code` snippet; its `imports` show the `aperia-ds5` import in Dev Mode.

- `npm run cc:publish -- --dry-run`: list what would publish, upload nothing
- `npm run cc:publish`: publish all component templates
- `npm run publish:icons`: publish the icon templates
- `npm run generate:icons`: regenerate the icon templates from Figma

---

## Using aperia-ds5 in a project

### 1. Install

```bash
npm install aperia-ds5
```

For local development against an unpublished build:

```json
// package.json
"aperia-ds5": "file:../aperia-ds5"
```

Running `npm install` will trigger `prepare` and build `dist/` automatically.

Then set up the agent skill (see [Agent skill](#agent-skill)):

```bash
npx aperia-ds5 init
```

### 2. Set up globals.css

```css
@import "tailwindcss";
@import "aperia-ds5/base.css";

/* Tell Tailwind to scan DS5 components for utility classes.
   Path is relative to this file:
     globals.css in app/  →  ../node_modules/aperia-ds5/dist
     globals.css at root  →  ./node_modules/aperia-ds5/dist  */
@source "../node_modules/aperia-ds5/dist";
```

`base.css` bundles everything in one import: design tokens, animations, Tailwind theme bridge, dark mode, Radix UI state variants, and base element styles.

### 3. Add ThemeProvider

```tsx
import { ThemeProvider } from "aperia-ds5/theme-provider"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
```

### 4. Set the viewport

```html
<meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content" />
```

In Next.js: `export const viewport = { width: "device-width", initialScale: 1, interactiveWidget: "resizes-content" }` in the root layout. `interactive-widget` makes Android Chrome shrink the page when the software keyboard opens; iPad and iPhone Safari ignore it and open the keyboard over the page, and the library's dialogs and sheets move above it on their own (`lib/visual-viewport.ts`).

### 5. Import components

```tsx
import { Button, Badge, Card, Input } from "aperia-ds5"
import { cn } from "aperia-ds5/utils"
```

### Data table

Install the peer dependency once: `npm install @tanstack/react-table`. Then define columns and pass your rows:

```tsx
import { DataTable, type ColumnDef, type DataTableFeatures } from "aperia-ds5/data-table"

const columns: ColumnDef<DataTableFeatures, Merchant>[] = [
  { accessorKey: "merchant", header: "Merchant" },
  { accessorKey: "email", header: "Email" },
]

<DataTable
  columns={columns}
  data={merchants}
  noun={["merchant", "merchants"]}
  search={{ placeholder: "Search merchants" }}
  sort={[{ value: "merchant", label: "Merchant" }]}
/>
```

The table draws the list toolbar (search, filters, and Sort), the table, and the count, pages, and Rows per Page in the table card's footer. Sort and the column headings set one order over the same columns; headings sort by default (`headingSort={false}` keeps them plain). For a different layout or server-side paging, build from the same parts: see the DataTable "Build your own" page in Storybook.

### Package exports

| Import | Contents |
|---|---|
| `aperia-ds5` | All UI components |
| `aperia-ds5/chart` | Chart components and all of recharts (needs `recharts` installed) |
| `aperia-ds5/data-table` | `DataTable` and all of TanStack Table (needs `@tanstack/react-table` installed) |
| `aperia-ds5/utils` | `cn()` (clsx + tailwind-merge) |
| `aperia-ds5/format` | How dates, times, money and counts are written (`formatDate`, `money`, `ago`, `plural` and more), pure functions |
| `aperia-ds5/list` | The list helpers (`filterRows`, `sortRows`, `pageRows` and their types), safe on the server |
| `aperia-ds5/theme-provider` | `ThemeProvider` |
| `aperia-ds5/eslint` | ESLint flat config for apps (see Lint rules for apps) |
| `aperia-ds5/base.css` | Styles, tokens, and Tailwind config |

### Lint rules for apps

`aperia-ds5/eslint` is an ESLint flat config (ESLint 9 or later) that catches the drift from the library: importing `sonner`, `recharts`, `@tanstack/react-table` or `radix-ui` (and `@radix-ui/*`) directly instead of from `aperia-ds5`, and a native `<input type="date">` where `DatePicker` exists. Each message names the import to use. It uses only core ESLint rules, so nothing else needs installing.

```js
// eslint.config.mjs
import aperia from "aperia-ds5/eslint"

export default [
  // ...the app's own configs
  ...aperia,
]
```

Put it after the app's configs. A flat config replaces a rule's options in every block that sets the rule rather than merging them, so an app that sets its own `no-restricted-imports` or `no-restricted-syntax` turns off aperia-ds5's for those files. Spread aperia-ds5's options into the app's own:

```js
import aperia, { ds5Imports, ds5Syntax } from "aperia-ds5/eslint"

export default [
  ...aperia,
  {
    files: ["src/**/*.tsx"],
    rules: {
      "no-restricted-syntax": ["error", ...ds5Syntax, /* the app's own */],
      "no-restricted-imports": ["error", { ...ds5Imports, paths: [...ds5Imports.paths, /* the app's own */] }],
    },
  },
]
```
 A type-only import from one of these packages can be allowed with `// eslint-disable-next-line no-restricted-imports`.

---

## Theming

`base.css` carries the shared Aperia look (Sales Portal's styling since 0.3.0): the tokens, the 0.5px edges, shadows, overlay and motion, and the blue primary `#0058cc` in both modes. The components already use it, so an app adds nothing for the shared look.

An app sets only its own **status and chart colors**, in its own CSS imported after the library:

```css
@import "tailwindcss";
@import "aperia-ds5/base.css";
@source "../node_modules/aperia-ds5/dist";
@import "./app.css";
```

What an app may set (its status and chart colors; the sidebar color only with a reason agreed here) and why is on the design language's [Color](docs/design-language/pages/foundations/color.md) page, "The app decides". Don't override shared tokens or restyle components with `[data-slot=…]` CSS; raise it here instead.

For your own markup, `surface` (card fill, edge, shadow, `rounded-xl`) and `control` (control fill, edge, shadow) give the same box as the components.

## App shell

Every Aperia app uses the same shell: a sidebar, a top bar or both, and a pane that holds the page. Wire them once in the app's layout (Next.js shown; any router works through `link`):

```tsx
import Link from "next/link"
import { AppMain, AppPane, AppPaneHeader, AppPaneHeaderContent, AppPaneContent, SidebarProvider, TooltipProvider } from "aperia-ds5"
import { AppBreadcrumb } from "@/components/layout/app-breadcrumb" // the app's own, built from the Breadcrumb parts
import { AppSidebar } from "@/components/layout/app-sidebar" // the app's own, built from the Sidebar parts

<TooltipProvider>
  <SidebarProvider className="h-svh min-h-0">
    <AppSidebar />
    <AppMain>                              {/* topBar={<TopBar>…</TopBar>} for app-wide controls */}
      <AppPane>
        <AppPaneHeader>
          <AppPaneHeaderContent>
            <AppBreadcrumb /> {/* the app's own, from the Breadcrumb parts: see Page Layout */}
          </AppPaneHeaderContent>
        </AppPaneHeader>
        <AppPaneContent>{children}</AppPaneContent>
      </AppPane>
    </AppMain>
  </SidebarProvider>
</TooltipProvider>
```

Build `app-sidebar.tsx` from the Sidebar parts: `Sidebar variant="inset" collapsible="icon"`, `SidebarHeader`, `SidebarContent`, and `SidebarFooter` with the app's account row. The Sidebar page shows the composition and the account recipe.

`AppPaneContent` is the page's scroll and column: 20px around it, centered up to 1440px, 20px between the page's sections. A board or wide table renders `<FullWidth />` to fill the pane. `TooltipProvider` goes around the shell once: the sidebar's tooltips need it.

Each page then starts with `PageHeader` (title, subtitle, `actions`, `menu={<RecordActions … />}`, `properties`); its title fills the breadcrumb's last crumb. A table opens a record from its name: `<TableCell><RecordLink href={…}>{name}</RecordLink></TableCell>`. The stories under Components/Navigation/App Shell show a list page, a record page, Dark and phone width.

## Agent skill

`aperia-ds5:design` is the design skill for coding agents. Its one file, `plugins/aperia-ds5/skills/design/SKILL.md`, holds what only agents need: what's shared and what an app owns, the order of work, the need → component table and the review checklist. The pages live in `docs/design-language/pages/` and are read live from the docs site: the Storybook build also writes [`llms.txt`](https://aperia-ds5.vercel.app/llms.txt) (the index, with the aperia-ds5 version the pages describe), `llms-full.txt` and every page as Markdown under `/llms/` (`scripts/llms-txt.mjs`). The skill compares that version with the app's installed aperia-ds5 and says when the app is behind.

The skill is the `design` skill of the `aperia-ds5` Claude Code plugin in this repo's marketplace (`.claude-plugin/marketplace.json`, plugin in `plugins/aperia-ds5`). The npm package ships `SKILL.md` and the plugin manifest, and no page, for Codex, Cursor and other agents.

**In an app**, run this once in its root and commit what it writes:

```bash
npx aperia-ds5 init          # --dry-run to see the changes first
```

It adds what is missing and replaces a block it wrote before when the block has changed (the 0.3.0 block too), so running it again changes nothing:

- `.claude/settings.json`: the `aperia` marketplace (this repo's `main`, auto-updated) and `aperia-ds5@aperia` enabled.
- `CLAUDE.md`: a block between `<!-- aperia-ds5:start … -->` and `<!-- aperia-ds5:end -->`: use the `aperia-ds5:design` skill on every UI change, or read the npm copy of `SKILL.md` if the plugin isn't loaded.
- `AGENTS.md`: the same block for Codex, Cursor and other agents, pointing at the npm copy of `SKILL.md`.
- It removes the rc.1 link `.claude/skills/aperia-app-design`, which would load the skill twice, and says if no stylesheet imports `aperia-ds5/base.css` yet.

Each teammate then installs the plugin once (needs GitHub access to this repo, through `gh auth login` and `gh auth setup-git` or an SSH key), or accepts Claude Code's prompt when they trust the folder:

```bash
claude plugin install aperia-ds5@aperia --scope project
```

Agents also find the setup on their own: the package description, the top of this README and the top of the type definitions tell them to run `init` and read the skill.

**Updating:** merge to `main`. Vercel deploys `main`, so a page change reaches every app's agents with the deploy. The plugin has no `version`, so each commit is a new `SKILL.md`; apps with `autoUpdate` pick it up within a session and load it at the next launch (or `/reload-plugins`). No npm release is needed for either. The npm copy of `SKILL.md` updates with the app's aperia-ds5, but it only says how to read the live pages. Keep `package.json`'s `version` on `main` at the release the pages describe, since `llms.txt` states it.

**No web access:** agents need to reach `aperia-ds5.vercel.app`. An agent that cannot says so instead of guessing the rules, and still has the installed types.
