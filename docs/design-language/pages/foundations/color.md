# Color

Color shows people what is content, what is an action, and what only frames them, in Light and in Dark.

## Principles

- Color frames content with neutral grays, thin borders, and one accent, the primary blue, so content has the most contrast on screen. The primary blue is the same in Light and in Dark.
- Muted text, the destructive color, and links reach a contrast of 4.5:1 on the page, on a muted fill, and on a highlighted menu row. The focus line reaches 3:1 against every fill it sits on.
- In Light, the sidebar is the Aperia navy. In Dark, the sidebar is the darkest neutral.

## The app decides

- Its status colors, one pair for each state, on badges and alerts. See [Status](../patterns/status.md).
- Its chart colors, the six roles for a chart's series. Check them against the status colors, so a series never reads as a state. See [Charts](../patterns/charts.md).
- Its avatar colors, a short set of fill and text pairs, each with its own Dark pair. See the rule on one picture for a record everywhere, on [Avatar](../components/avatar.md).
- Its logo and product name.

## Options

### Fills

| Token | For |
|---|---|
| `--background` | The page behind the cards, and the fill of dialogs and sheets |
| `--card` | Cards, and boxes built like them, such as a tile |
| `--popover` | Menus, popovers, and lists that open over the page |
| `--control` | The fill of fields, outline buttons, checkboxes, radios, and the chosen tab |
| `--muted` | Recessed fills, such as an outline button on hover, a highlighted menu row, and a card footer at half strength |
| `--accent` | Another name for Muted, which menus use for the highlighted item |
| `--secondary` | The fill of a Secondary button |
| `--ghost-hover` | A ghost button under the pointer, tinted by its own text color |
| `--overlay` | The dim behind dialogs and sheets |

### Accents

| Token | For |
|---|---|
| `--primary` | The main button, and the mark of a chosen option, such as a ticked checkbox or a switch that is on |
| `--link` | Links in running text and the Link button |
| `--destructive` | A delete action, as red text on a light red tint, and an error's text and border |

### Text

| Token | For |
|---|---|
| `--foreground` | Body text, values, and headings |
| `--muted-foreground` | Labels, descriptions, hints, and a missing value (—) |
| `--card-foreground`, `--popover-foreground` | Text on a card and in a popover, the same as Foreground |
| `--primary-foreground`, `--secondary-foreground`, `--accent-foreground` | Text on the fill of the same name, such as a primary button's label |
| `--destructive-foreground` | No use on an Aperia screen, because a delete action is red text on a tint |

### Lines

| Token | For |
|---|---|
| `--border` | The border of cards, tables, and panels, and the dividers between rows |
| `--input` | The border of controls |
| `--ring` | The focus line |

### Sidebar

| Token | For |
|---|---|
| `--sidebar` | The sidebar's fill |
| `--sidebar-foreground` | The sidebar's text and icons |
| `--sidebar-primary`, `--sidebar-primary-foreground` | The open page's entry and the logo's tile, with their text |
| `--sidebar-accent`, `--sidebar-accent-foreground` | An entry under the pointer, or whose menu is open, with its text |
| `--sidebar-border` | The sidebar's dividers |
| `--sidebar-ring` | The focus line in the sidebar |

### Charts

| Token | For |
|---|---|
| `--chart-1` … `--chart-6` | A chart's series, in order, in the app's own colors |

## Choosing a role

See [Surfaces and Elevation](surfaces-and-elevation.md) for the fill each part sits on.

| Rule | Why |
|---|---|
| Use Foreground for every value people read, and Muted foreground only for labels, descriptions, hints, and a missing value. | Muted text has less contrast, so a value in it reads as unimportant. |
| Use Link, never Primary, for text that goes somewhere. | In Dark, Primary is too dark to read as text. |
| Use Ring, never Primary, for a focus line the app draws. | In Dark, Ring is a lighter blue, so the line shows on every fill. |
| Use Input for the border of a control, and Border for the border of a card, a table, or a panel and for a divider. | A control's stronger border shows people where to type. |
| Use Destructive only for an error and for an action that loses data, as the destructive-color rule on [Confirmations and Delete](../patterns/confirmations-and-delete.md) defines it. | Red kept for losses and errors still stops people. |
| Use the sidebar's roles for anything inside the sidebar, such as the logo's tile. | The sidebar is navy in Light, so the page's grays and blue disappear on it. |

## Rules

### Use the primary color only for what it marks

Use it for the main button and for a chosen option, such as a ticked checkbox. Links take the Link color. Anything else in the primary color pulls attention from the real action.

- **Do:** Use the primary color for the one main button, such as Add Task, and keep the heading neutral.
- **Don't:** Color a heading or an icon with the primary color, or show a status as a small primary button.

### Pick the role, not a fixed value

Every role has a Light value and a Dark value, and the whole screen switches between them at once. A fixed value keeps its Light look and loses its contrast in Dark.

- **Do:** Take the highlight of a hovered row from Muted.
- **Don't:** Type a fixed gray for a highlight, such as a hex code copied from a mock-up.

### Leave every shared color to the library

An app sets only the colors listed under The app decides, such as its status and chart colors. See [Overview](../overview.md) for how to propose a change.

- **Do:** Propose a change to a shared color, such as a different hover gray, as an issue on aperia-ds5.
- **Don't:** Set `--primary`, `--link`, `--ring`, or a `--sidebar-*` variable in the app's CSS.

## Composition

- Each role is a CSS variable in `aperia-ds5/base.css`, used as a Tailwind class, such as `bg-card`, `text-muted-foreground`, or `ring-border`.
- The app's colors live in one file, `brand.css`, imported after `aperia-ds5/base.css`. Copy [brand.example.css](../assets/brand.example.css), change the values, keep the names, and delete any line whose value equals the library's.
- Status colors reach [`Badge`](../components/badge.md) and [`Alert`](../components/alert.md) through `className`. See [Alert](../components/alert.md) for a warning `Alert`.
- Avatar colors are set in the app's picture adapter.
