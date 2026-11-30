# For Developers

Developers install aperia-ds5 in an app, import its styles once, and build every screen from its components.

## Install

Install the package, then set up the agent skill in the app's root:

```bash
npm install aperia-ds5
npx aperia-ds5 init
```

`init` turns on the design skill in the app's Claude Code settings, and adds a short block to `CLAUDE.md` and
`AGENTS.md` that points every coding agent at it. The skill has the agent read these pages before it changes a screen.
Running `init` again replaces its block when a new version of aperia-ds5 changes it, and changes nothing else.

The app installs React 19 and Tailwind CSS 4 itself. It installs `recharts` 3 when it draws charts and
`@tanstack/react-table` 9 when it uses the data table. The library uses the app's copy of each one, because a second
copy breaks hooks, tooltips, and axes with no error. Everything else, such as shadcn/ui, Radix UI, and Lucide icons,
comes with the package.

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
