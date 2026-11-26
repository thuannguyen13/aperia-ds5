# Color

Color gives each part of a screen its fill, text, border, or dim by role, in Light and in Dark.

## Principles

- Color frames content with neutral grays, thin borders, and one accent, the primary blue, so content has the most contrast on screen.
- Every role has a Light value and a Dark value, and the whole screen switches between them at once. The primary blue is the same in both.
- Muted text, the destructive color, and links reach a contrast of 4.5:1 on the page, on a muted fill, and on a highlighted menu row. The focus line reaches 3:1 against every fill it sits on.
- Borders and the overlay are see-through, so each looks the same on any fill.
- In Light, the sidebar is the Aperia navy, which is shared. An app changes it only when the design system team agrees. In Dark, the sidebar is the darkest neutral.

## The app decides

- Its status colors, one pair for each state, on badges and alerts. See [Status](../patterns/status.md).
- Its chart colors, the six roles for a chart's series. Check them against the status colors, so a series never reads as a state. See [Charts](../patterns/charts.md).
- Its avatar colors, a short set of fill and text pairs, each with its own Dark pair. See [People and Pictures](../patterns/people-and-pictures.md).
- Its logo and product name.

## Choosing a role

See [Surfaces and Elevation](surfaces-and-elevation.md) for which fill each part sits on.

| Role | Token | Fits |
|---|---|---|
| Background | `--background` | The page behind the cards, and the fill of dialogs and sheets |
| Foreground | `--foreground` | Body text and headings |
| Card | `--card` | Cards, and tables or empty states that sit on the page |
| Popover | `--popover` | Menus, popovers, and lists that open over the page |
| Control | `--control` | The fill of fields, outline buttons, checkboxes, radios, and the chosen tab |
| Primary | `--primary` | The main button, and the mark of a chosen option, such as a ticked checkbox, a picked radio, or a switch that is on |
| Link | `--link` | Links in running text and the Link button |
| Secondary | `--secondary` | Secondary buttons |
| Muted | `--muted` | Recessed fills, such as an outline button on hover, a highlighted menu row, and a card footer at half strength. Accent is another name for Muted. |
| Muted foreground | `--muted-foreground` | Labels, descriptions, hints, and a missing value (—) |
| Destructive | `--destructive` | Delete actions and errors |
| Border | `--border` | The border of cards, tables, and panels, and the dividers between rows |
| Input | `--input` | The border of controls |
| Ring | `--ring` | The focus line |
| Overlay | `--overlay` | The dim behind dialogs and sheets |
| Sidebar | `--sidebar` | The sidebar's fill |
| Chart 1 to 6 | `--chart-1` … `--chart-6` | A chart's series, in order |

## Rules

### 1. Use the primary color only for what it marks

Use it for the main button and for a chosen option, such as a ticked checkbox. Links take the Link color. Anything else in the primary color pulls attention from the real action.

- **Do:** Use the primary color for the one main button, such as Add Task, and keep the heading neutral.
- **Don't:** Color a heading or an icon with the primary color, or show a status as a small primary button.

### 2. Pick the role, not a fixed value

A fixed value keeps its Light look and loses its contrast in Dark.

- **Do:** Take the highlight of a hovered row from Muted.
- **Don't:** Pick a gray by eye for a highlight, such as `#ececec`.

### 3. Leave every shared color to the library

An app sets only its status and chart colors in CSS. See [Overview](../overview.md) for how to propose a change.

- **Do:** Propose a different hover gray as an issue on aperia-ds5.
- **Don't:** Set `--primary`, `--link`, `--ring`, or a `--sidebar-*` variable in the app's CSS.

## Composition

- Each role is a CSS variable in `aperia-ds5/base.css`, used as a Tailwind class, such as `bg-card`, `text-muted-foreground`, or `ring-border`.
- The app's colors live in one file, `brand.css`, imported after `aperia-ds5/base.css`. Copy [brand.example.css](../assets/brand.example.css), change the values, keep the names, and delete any line whose value equals the library's.
- Status colors reach [`Badge`](../components/badge.md) and [`Alert`](../components/alert.md) through `className`. See [Banner Alerts](../patterns/banner-alerts.md) for a warning `Alert`.
- Avatar colors are set in the app's picture adapter.
