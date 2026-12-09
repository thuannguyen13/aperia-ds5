# For Developers

Developers install aperia-ds5 in an app, import its styles once, and build every screen from its components.

## Install

Install the package, then set up the agent skill in the app's root:

```bash
npm install aperia-ds5
npx aperia-ds5 init
```

`init` sets up the agent skill, which has agents read these pages before they change a screen. [Use the agent skill](#use-the-agent-skill) says what it writes and how the team uses it.

The app installs React 19 and Tailwind CSS 4 itself. It installs `recharts` 3 when it draws charts and `@tanstack/react-table` 9 when it uses the data table. The library uses the app's copy of each one, because a second copy breaks hooks, tooltips, and axes with no error. Everything else, such as shadcn/ui, Radix UI, and Lucide icons, comes with the package.

## Use the agent skill

The `aperia-ds5:design` skill has coding agents build screens the Aperia way, reading these pages from the installed package.

1. In the app's root, once, run `npx aperia-ds5 init` and commit what it writes.
2. Each developer, once, runs `claude plugin install aperia-ds5@aperia --scope project`. It needs GitHub access to the aperia-ds5 repository, through `gh auth login` and `gh auth setup-git` or an SSH key.
3. Claude Code loads the skill on UI work. Type `/aperia-ds5:design` to call it.
4. Updates arrive on their own with each merge to `main`.

What `init` writes, how Codex and Cursor use it, and version checks are in the README's [Agent skill](https://github.com/thuannguyen13/aperia-ds5#agent-skill) section.

## Set up the styles

The app's global stylesheet imports Tailwind, then aperia-ds5's styles, then tells Tailwind to read the library's classes. The `@source` path is relative to the stylesheet, so it is `../node_modules/aperia-ds5/dist` from a stylesheet in `app/` and `./node_modules/aperia-ds5/dist` from one at the root. The app's own CSS comes last.

```css
@import "tailwindcss";
@import "aperia-ds5/base.css";
@source "../node_modules/aperia-ds5/dist";
@import "./app.css";
```

That CSS holds the colors the app sets itself, such as its status and chart colors, as The app decides on [Color](../foundations/color.md) lists. It never overrides a shared token or restyles a component with `[data-slot=…]` CSS; a need the library does not meet is raised with the library instead.

The app wraps its root in `ThemeProvider`, which switches Light and Dark mode. `ThemeProvider` sets a class on `<html>` before React loads, so in Next.js the `<html>` element takes `suppressHydrationWarning`:

```tsx
import { ThemeProvider } from "aperia-ds5/theme-provider"

<html lang="en" suppressHydrationWarning>
  <body>
    <ThemeProvider>{children}</ThemeProvider>
  </body>
</html>
```

## Load the font

The library sets Inter as the font, with the device's own font as the fallback, but it does not download Inter. Inter is shared by every Aperia app; change it only with the design system team. The app loads Inter once, at its root, with the font loader it already uses. A Next.js app can use `next/font`, and any app can add a Google Fonts link to the page's head.

Load the regular, medium, semibold, and bold weights, because the components use all four. See [Typography](../foundations/typography.md) for where each weight goes.

## Set the viewport

The page's head sets the viewport, so a phone shows the app at its own width and a software keyboard shrinks the page instead of covering it on Android:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content" />
```

A Next.js app sets it in its root layout's `viewport` export, with `interactiveWidget: "resizes-content"`. iPad and iPhone Safari ignore `interactive-widget` and open the keyboard over the page. Dialogs, alert dialogs and sheets move above it on their own, with nothing for the app to add.

## Wire the shell

The shell goes in the app's root layout, once ([App Shell](../foundations/app-shell.md)). The sidebar is the app's own `components/layout/app-sidebar.tsx`, built from the Sidebar parts as [Sidebar](../components/sidebar.md) shows.

```tsx
import Link from "next/link"
import { AppMain, AppPane, AppPaneContent, AppPaneHeader, AppPaneHeaderContent, SidebarProvider, Toaster, TooltipProvider } from "aperia-ds5"
import { AppBreadcrumb } from "@/components/layout/app-breadcrumb"
import { AppSidebar } from "@/components/layout/app-sidebar"

<TooltipProvider>
  <SidebarProvider className="h-svh min-h-0">
    <AppSidebar />
    <AppMain>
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
  <Toaster />
</TooltipProvider>
```

Each page then starts with `PageHeader`. See App Shell for a shell with a top bar, and [Page Layout](../foundations/page-layout.md) for the parts of a page.

## Import components

Components come from the package's root. Charts, the data table, and the helpers come from their own paths.

| Import | Contents |
|---|---|
| `aperia-ds5` | Every component |
| `aperia-ds5/chart` | The chart parts and all of recharts |
| `aperia-ds5/data-table` | `DataTable`, its parts, and all of TanStack Table |
| `aperia-ds5/format` | Dates, times, amounts, and counts, written as the pages say |
| `aperia-ds5/list` | Sorting, filtering, and paging a list's rows, also on the server |
| `aperia-ds5/utils` | `cn()`, which joins class names |
| `aperia-ds5/theme-provider` | `ThemeProvider` |
| `aperia-ds5/eslint` | The ESLint flat config for apps ([Set up the lint rules](#set-up-the-lint-rules)) |
| `aperia-ds5/base.css` | The styles, tokens, and Tailwind configuration |

An app uses each component as it ships and adjusts it only with `className` and its props. It never wraps or re-exports a component, and never restyles one in the app's CSS, so every app gets the library's fixes. Build a composition from the plain components instead, as each page's Composition shows.

## Set up the lint rules

`aperia-ds5/eslint` is an ESLint flat config (ESLint 9 or later) that catches drift from the library. It flags importing `sonner`, `recharts`, `@tanstack/react-table` or `radix-ui` (and `@radix-ui/*`) directly instead of from `aperia-ds5`, and a native `<input type="date">` where `DatePicker` exists. Each message names the import to use. It uses only core ESLint rules, so nothing else needs installing. Put it after the app's own configs:

```js
// eslint.config.mjs
import aperia from "aperia-ds5/eslint"

export default [
  // ...the app's own configs
  ...aperia,
]
```

A flat config replaces a rule's options in every block that sets the rule, rather than merging them. An app that sets its own `no-restricted-imports` or `no-restricted-syntax` turns off aperia-ds5's for those files, so it spreads aperia-ds5's options into its own:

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

## Where to read

Each component's page in Storybook shows its live examples with their code and its props, on the Code tab when the page has guidance. [Overview](../overview.md) says what a page marked Preview means. Coding agents read these same pages as they work, from the copy each version of aperia-ds5 ships in `node_modules/aperia-ds5/dist/docs/`, so they read the guidance for the version the app has installed. What changed in each release is in `node_modules/aperia-ds5/CHANGELOG.md`.
