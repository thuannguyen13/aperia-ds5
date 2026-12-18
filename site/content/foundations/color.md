# Color

Color follows shared roles, so fills, text, borders, and dims stay consistent across the interface in Light and Dark.

## Principles

- **The interface stays neutral.** Gray surfaces and thin borders let the information on screen hold users' attention.
- **One accent color marks action and selection.** Because it means only that, users can trust it wherever it appears.
- **Every color works in Light and in Dark.** The whole interface switches together, so text and controls stay readable in either mode.
- **Text and icons keep enough contrast.** They stay legible on every background they appear on.
- **Color is never the only signal.** Every state and series also has a word, an icon, or a shape, so users who cannot tell colors apart get the same meaning. See the color-alone rule on [Accessibility](accessibility.md).
- **Aperia products share one palette.** The same colors in every product let users recognize them as one family.

## The app decides

- Its status colors, one pair for each state, on badges and alerts. See [Status](../patterns/status.md).
- Its chart colors, the six roles for a chart's series. Check them against the status colors, so a series never reads as a state. See [Charts](../patterns/charts.md).
- Its avatar colors, a short set of fill and text pairs, each with its own Dark pair. See the rule on one picture for a record everywhere, on [Avatar](../components/avatar.md).
- Whether a negative figure is also in the destructive color. See [Money and Numbers](money-and-numbers.md).
- Its logo and product name.

## Options

### Colors

| Token | Role |
|---|---|
| `--background` | The page behind the cards, and the fill of dialogs and sheets |
| `--card` | Cards, and boxes built like them, such as a tile |
| `--popover` | Menus, popovers, and lists that open over the page |
| `--control` | The fill of fields, outline buttons, checkboxes, radios, and the chosen tab |
| `--control-disabled` | The fill of a disabled field, a gray tint in Light and none in Dark, so the field sits behind the enabled ones |
| `--muted` | Recessed fills, such as an outline button on hover, a highlighted menu row, and a card footer at half strength |
| `--accent` | Another name for Muted, which menus use for the highlighted item |
| `--secondary` | The fill of a Secondary button |
| `--ghost-hover` | A ghost button under the pointer, tinted by its own text color |
| `--overlay` | The dim behind dialogs and sheets |
| `--primary` | The main button, and the mark of a chosen option, such as a ticked checkbox or a switch that is on |
| `--link` | Links in running text and the Link button |
| `--destructive` | A delete action, as red text on a light red tint, and the message under a field in error, and its border |
| `--foreground` | Body text, values, and headings |
| `--muted-foreground` | Labels, descriptions, hints, and a missing value (—) |
| `--card-foreground`, `--popover-foreground` | Text on a card and in a popover, the same as Foreground |
| `--primary-foreground`, `--secondary-foreground`, `--accent-foreground` | Text on the fill of the same name, such as a primary button's label |
| `--destructive-foreground` | No use on an Aperia screen, because a delete action is red text on a tint |
| `--border` | The border of cards, tables, and panels, and the dividers between rows |
| `--input` | The border of controls |
| `--ring` | The focus line |
| `--sidebar` | The sidebar's fill |
| `--sidebar-foreground` | The sidebar's text and icons |
| `--sidebar-primary`, `--sidebar-primary-foreground` | The open page's entry and the logo's tile, with their text |
| `--sidebar-accent`, `--sidebar-accent-foreground` | An entry under the pointer, or whose menu is open, with its text |
| `--sidebar-border` | The sidebar's dividers |
| `--sidebar-ring` | The focus line in the sidebar |
| `--chart-1` … `--chart-6` | A chart's series, in order, in the app's own colors |

## Choosing a role

See [Surfaces and Elevation](surfaces-and-elevation.md) for the fill each part sits on.

| Rule | Why |
|---|---|
| Use Foreground for every value users read, and Muted foreground only for labels, descriptions, hints, and a missing value. | Muted text has less contrast, so a value in it reads as unimportant. |
| Use Link, never Primary, for text that goes somewhere. | Primary marks action and selection, not text, and in Dark it is too dark to read as text. |
| Use Ring, never Primary, for a focus line the app draws. | Focus is not an action or a selection, and in Dark Ring is a lighter blue, so the line shows on every fill. |
| Use Input for the border of a control, and Border for the border of a card, a table, or a panel and for a divider. | A control's stronger border shows users where to type. |
| Use Destructive only for an error, an action that loses data, and a negative figure the app marks in red. [Confirmations and Delete](../patterns/confirmations-and-delete.md) defines an action that loses data. | Those are the only things red marks, so it still stops users. |
| Use the sidebar's roles for anything inside the sidebar, such as the logo's tile. | The sidebar is navy in Light, so the page's grays and blue disappear on it. |

## Rules

### Keep each color for what it marks

Each color in the interface has one job. Primary marks the main action and a chosen option, destructive marks an error or a loss, a status color marks a state, and a chart color marks a series. Color goes only on the element that marks, such as the button, the badge with its label, the icon that shows an alert's kind, the message under a field in error, a chart's series. Headings, body text, labels, and every other icon stay in the neutral text colors.

- **Do:** Let the main button, a status badge, or an error's icon carry the color, and keep the heading and the text beside them neutral.
- **Don't:** Color a heading, a paragraph, or a decorative icon, or show a state as a badge in the bare primary color, such as a blue section title, a red alert description, or a primary "Active" badge.

### Pick the role, not a fixed value

This holds for every color the app sets itself, in a class or in its own CSS. A fixed value keeps its Light look and loses its contrast in Dark.

- **Do:** Take the highlight of a hovered row from Muted.
- **Don't:** Pick a gray by eye for a highlight, such as `#ececec`.

## Composition

- Each role is a CSS variable in `aperia-ds5/base.css`, used as a Tailwind class, such as `bg-card`, `text-muted-foreground`, or `ring-border`.
- The tokens are shadcn's with Aperia's values, plus the library's own `--control`, `--control-disabled`, `--overlay`, `--link`, and `--ghost-hover`.
- Status colors reach [`Badge`](../components/badge.md) and [`Alert`](../components/alert.md) through `className`. See [Alert](../components/alert.md) for a warning `Alert`.
- Avatar colors reach [`Avatar`](../components/avatar.md) through its `colors` prop, picked from the record's id.
- Muted text, the destructive color, and links reach a contrast of 4.5:1 on the page, on a muted fill, and on a highlighted menu row. The focus line reaches 3:1 against every fill it sits on.
- Borders and the overlay are see-through, so each looks the same on any fill.
- The sidebar's colors are shared, and an app changes them only when the design system team agrees.
