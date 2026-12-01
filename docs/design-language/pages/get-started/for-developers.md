# For Developers

Developers install aperia-ds5 in an app, import its styles once, and build every screen from its components.

## Install

Install the package, then set up the agent skill in the app's root:

```bash
npm install aperia-ds5
npx aperia-ds5 init
```

`init` sets up the agent skill, which has agents read these pages before they change a screen. [Use the agent
skill](#use-the-agent-skill) says what it writes and how the team uses it.

The app installs React 19 and Tailwind CSS 4 itself. It installs `recharts` 3 when it draws charts and
`@tanstack/react-table` 9 when it uses the data table. The library uses the app's copy of each one, because a second
copy breaks hooks, tooltips, and axes with no error. Everything else, such as shadcn/ui, Radix UI, and Lucide icons,
comes with the package.

## Use the agent skill

The agent skill has coding agents build screens the Aperia way. It is one file, `SKILL.md`, the `aperia-ds5:design`
skill of the `aperia-ds5` Claude Code plugin. It holds only what agents need. That is what every app shares and what
each app decides, the order of work, which component fits each need, and a review checklist. All guidance stays on these
pages. Agents read them live from the docs site, which serves `llms.txt`, `llms-full.txt`, and each page as Markdown
under `/llms/`. So a page change reaches every app's agents with the next deploy.

**Set up the app once.** In the app's root, run `npx aperia-ds5 init`, add `--dry-run` to preview it, and commit what it
writes. It adds the `aperia` plugin marketplace and the plugin to `.claude/settings.json`. It adds a short block to
`CLAUDE.md` and `AGENTS.md` that tells agents to use the skill on every UI change. Running it again replaces its own
block when a new version of aperia-ds5 changes it, and changes nothing else.

**Install the plugin once per developer.** Run `claude plugin install aperia-ds5@aperia --scope project`, or accept
Claude Code's prompt when you trust the app's folder. The plugin comes from the aperia-ds5 repository on GitHub, so it
needs access to that repository, through `gh auth login` and `gh auth setup-git`, or an SSH key. A missing GitHub login
is the usual reason the install fails.

**Use it.** Claude Code loads the skill on any UI change, through the block in `CLAUDE.md`. To call it yourself, type
`/aperia-ds5:design`. Codex, Cursor, and other agents read the copy of `SKILL.md` in the package, through `AGENTS.md`.
Agents need web access to the docs site, and one that has none says so instead of guessing the rules.

**Updates arrive on their own.** Each merge to `main` updates the skill and the pages, with no npm release. Claude Code
picks up a new skill within a session and loads it at the next launch, or at once with `/reload-plugins`. The skill
compares the version the docs describe with the app's installed aperia-ds5, and says when the app is behind. The
README's [Agent skill](https://github.com/thuannguyen13/aperia-ds5#agent-skill) section says more.

## Set up the styles

The app's global stylesheet imports Tailwind, then aperia-ds5's styles, then tells Tailwind to read the library's
classes. The `@source` path is relative to the stylesheet. The app's own CSS comes last.

```css
@import "tailwindcss";
@import "aperia-ds5/base.css";
@source "../node_modules/aperia-ds5/dist";
@import "./app.css";
```

That CSS holds the app's own colors, such as its status and chart colors, and any value it overrides from the template on [Color](../foundations/color.md).

The app wraps its root in `ThemeProvider`, which switches Light and Dark mode:

```tsx
import { ThemeProvider } from "aperia-ds5/theme-provider"

<ThemeProvider>{children}</ThemeProvider>
```

## Load the font

The library sets Inter as the font, with the device's own font as the fallback, but it does not download Inter. Inter is shared by every Aperia app; change it only with the design system team. The app
loads Inter once, at its root, with the font loader it already uses. A Next.js app can use `next/font`, and any app can
add a Google Fonts link to the page's head.

Load the regular, medium, semibold, and bold weights, because the components use all four. See
[Typography](../foundations/typography.md) for where each weight goes.

## Set the viewport

The page's head sets the viewport, so a phone shows the app at its own width and a software keyboard shrinks the page
instead of covering it on Android:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content" />
```

A Next.js app sets it in its root layout's `viewport` export, with `interactiveWidget: "resizes-content"`. iPad and
iPhone Safari ignore `interactive-widget` and open the keyboard over the page. Dialogs, alert dialogs and sheets move
above it on their own, with nothing for the app to add.

## Wire the shell

The shell goes in the app's root layout, once ([App Shell](../foundations/app-shell.md)). The sidebar is the app's
own `components/layout/app-sidebar.tsx`, built from the Sidebar parts as [Sidebar](../components/sidebar.md) shows.

```tsx
import Link from "next/link"
import { AppContent, AppHeader, AppMain, AppPane, SidebarProvider, Toaster, TooltipProvider } from "aperia-ds5"
import { AppSidebar } from "@/components/layout/app-sidebar"

<TooltipProvider>
  <SidebarProvider className="h-svh min-h-0">
    <AppSidebar />
    <AppMain>
      <AppPane>
        <AppHeader crumbs={crumbs} link={Link}>
          <AppContent>{children}</AppContent>
        </AppHeader>
      </AppPane>
    </AppMain>
  </SidebarProvider>
  <Toaster />
</TooltipProvider>
```

Each page then starts with `PageHeader`. See App Shell for a shell with a top bar, and
[Page Layout](../foundations/page-layout.md) for the parts of a page.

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

An app uses each component as it ships and adjusts it only with `className` and its props. It never wraps a component
in its own copy or restyles it in the app's CSS, so every app gets the library's fixes.

## Where to read

Each component's page in Storybook shows its live examples with their code and its props, on the Code tab when the page
has guidance. [Overview](../overview.md) says what a page marked Preview means. Coding agents read these same pages from the docs site as they work. An update to a page then reaches
every app at once, with no new version of aperia-ds5.
