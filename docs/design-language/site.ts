// The docs' site map: every section, group and page in the order the sidebar shows them (Get Started, Foundations,
// Styles, Components, Patterns, Examples). Index pages, links between
// pages and each component's home read this list, so a page moves by changing it here, its .mdx Meta title, and the
// sidebar order in .storybook/preview.tsx (`node scripts/sidebar-order.mjs --check` checks that the three agree).

/** A page that renders a skill file, named by its path from the skill's root. */
export type SkillPage = { file: string }
/**
 * A library component's home, named by its folder under components/ui. Its file in the skill,
 * `components/<dir>.md`, holds its title, its lead, its guidance when it has any, and its generated usage, examples and
 * props.
 */
export type ComponentPage = {
  dir: string
  name: string
  /**
   * The lead, read from the component's file. A component whose file does not hold its lead yet keeps it here until
   * the docs fan-out moves it.
   */
  lead?: string
  /** The page that holds the component's guidance when its own file does not, such as a pattern page. */
  pattern?: string
}
export type Group<P> = { title: string; pages: P[] }
export type Section<P> = {
  title: string
  lead: string
  /** Pages that sit at the top of the section, outside any group. */
  pages?: P[]
  groups?: Group<P>[]
}

export const GET_STARTED: Section<SkillPage> = {
  title: "Get Started",
  lead: "Get Started explains what the Aperia design language holds and how designers and developers start using it.",
  pages: [
    { file: "overview.md" },
    { file: "get-started/for-designers.md" },
    { file: "get-started/for-developers.md" },
  ],
}

export const FOUNDATIONS: Section<SkillPage> = {
  title: "Foundations",
  lead: "Foundations are the rules that apply across every screen, such as layout, content design, states, and accessibility.",
  pages: [{ file: "foundations/accessibility.md" }],
  groups: [
    {
      title: "Layout",
      pages: [
        { file: "foundations/app-shell.md" },
        { file: "foundations/page-layout.md" },
        { file: "foundations/screen-sizes.md" },
        { file: "foundations/spacing.md" },
        { file: "foundations/sizes.md" },
      ],
    },
    {
      title: "Content Design",
      pages: [
        { file: "foundations/copy.md" },
        { file: "foundations/copy-templates.md" },
        { file: "foundations/money-and-numbers.md" },
      ],
    },
    {
      title: "States",
      pages: [
        { file: "foundations/loading.md" },
        { file: "foundations/saving-and-feedback.md" },
        { file: "foundations/errors-and-validation.md" },
        { file: "foundations/empty-states.md" },
        { file: "foundations/disabled-with-a-reason.md" },
      ],
    },
  ],
}

export const STYLES: Section<SkillPage> = {
  title: "Styles",
  lead: "Styles are the visual values that every component uses, such as color, type, shape, elevation, motion, and icons.",
  pages: [
    { file: "styles/surfaces-and-layers.md" },
    { file: "styles/color.md" },
    { file: "styles/typography.md" },
    { file: "styles/border-and-radius.md" },
    { file: "styles/elevation.md" },
    { file: "styles/motion.md" },
    { file: "styles/icons.md" },
  ],
}

export const COMPONENTS: Section<ComponentPage> = {
  title: "Components",
  lead: "Components are the building blocks that aperia-ds5 ships, grouped by what people do with them. The components of a pattern, such as the list toolbar, are on that pattern's page.",
  groups: [
    {
      title: "Actions",
      pages: [
        {
          dir: "button",
          name: "Button",
          lead: "A button starts an action, such as saving a form or opening a sheet.",
        },
        {
          dir: "button-group",
          name: "Button Group",
          lead: "A button group joins related buttons into one row with shared edges.",
        },
        {
          dir: "toggle",
          name: "Toggle",
          lead: "A toggle is a button that stays pressed while its option is on.",
        },
        {
          dir: "toggle-group",
          name: "Toggle Group",
          lead: "A toggle group is a row of toggles in which one or several options can be on.",
        },
        {
          dir: "dropdown-menu",
          name: "Dropdown Menu",
          lead: "A dropdown menu lists actions or options under a button.",
        },
        {
          dir: "context-menu",
          name: "Context Menu",
          lead: "A context menu lists the actions for an item when people right-click it.",
        },
        {
          dir: "menubar",
          name: "Menubar",
          lead: "A menubar is a row of menus that stays on screen, as in a desktop app.",
        },
      ],
    },
    {
      title: "Communication",
      pages: [
        {
          dir: "alert",
          name: "Alert",
          lead: "An alert shows a message about a page or a section inside its content.",
        },
        {
          dir: "badge",
          name: "Badge",
          lead: "A badge shows a short status, count, or label beside other content.",
        },
        {
          dir: "sonner",
          name: "Toast",
          lead: "A toast confirms that an action finished, in a corner of the screen.",
        },
        {
          dir: "tooltip",
          name: "Tooltip",
          lead: "A tooltip shows a short label for a control when people point at it or focus it.",
        },
        {
          dir: "hover-card",
          name: "Hover Card",
          lead: "A hover card shows a preview of a linked record when people point at the link.",
        },
        {
          dir: "progress",
          name: "Progress",
          lead: "A progress bar shows how much of a task is done.",
        },
        {
          dir: "spinner",
          name: "Spinner",
          lead: "A spinner shows that an action is running, inside a button or a small area.",
        },
        {
          dir: "skeleton",
          name: "Skeleton",
          lead: "A skeleton holds the shape of content while it loads.",
        },
        {
          dir: "empty",
          name: "Empty",
          lead: "Empty is the layout that an empty state is built from, with an icon, a title, a line of text, and actions.",
        },
        {
          dir: "kbd",
          name: "Kbd",
          lead: "Kbd shows a keyboard key or shortcut, such as ⌘K.",
        },
      ],
    },
    {
      title: "Containment",
      pages: [
        {
          dir: "card",
          name: "Card",
          lead: "A card groups the content and actions about one subject in a box.",
        },
        {
          dir: "item",
          name: "Item",
          lead: "An item is one row of content with optional media, a title, a description, and actions.",
        },
        {
          dir: "dialog",
          name: "Dialog",
          lead: "A dialog opens over the page to ask for a decision or a short input.",
        },
        {
          dir: "alert-dialog",
          name: "Alert Dialog",
        },
        {
          dir: "sheet",
          name: "Sheet",
          lead: "A sheet slides in from the side of the screen to hold a form or details without leaving the page.",
        },
        {
          dir: "drawer",
          name: "Drawer",
          lead: "A drawer slides up from the bottom of the screen, mostly on a phone.",
        },
        {
          dir: "popover",
          name: "Popover",
          lead: "A popover shows controls or content in a panel that opens from a button.",
        },
        {
          dir: "accordion",
          name: "Accordion",
          lead: "An accordion is a list of headings that each open to show their content.",
        },
        {
          dir: "collapsible",
          name: "Collapsible",
          lead: "A collapsible shows or hides one section of content.",
        },
        {
          dir: "tabs",
          name: "Tabs",
          lead: "Tabs switch between views of related content in one place.",
        },
      ],
    },
    {
      title: "Navigation",
      pages: [
        {
          dir: "app-shell",
          name: "App Shell",
          lead: "An app shell frames every page with a sidebar, a top bar, or both, and a main content area.",
        },
        {
          dir: "sidebar",
          name: "Sidebar",
        },
        {
          dir: "top-bar",
          name: "Top Bar",
          lead: "A top bar runs across the top of the shell and holds the app's logo, its pages, Search, and the account.",
        },
        {
          dir: "breadcrumb",
          name: "Breadcrumb",
          lead: "A breadcrumb shows where a page sits in the app and links to the pages above it.",
        },
        {
          dir: "navigation-menu",
          name: "Navigation Menu",
          lead: "A navigation menu is a row of links whose items can open panels of more links.",
        },
        {
          dir: "pagination",
          name: "Pagination",
          lead: "Pagination moves between the pages of a long list.",
        },
        {
          dir: "command",
          name: "Command",
          lead: "A command menu narrows a list of actions or records as people type.",
        },
      ],
    },
    {
      title: "Selection",
      pages: [
        {
          dir: "checkbox",
          name: "Checkbox",
          lead: "A checkbox turns one option on or off, or picks several options from a list.",
        },
        {
          dir: "radio-group",
          name: "Radio Group",
          lead: "A radio group picks one option from a short list that is always in view.",
        },
        {
          dir: "switch",
          name: "Switch",
          lead: "A switch turns a setting on or off, and the change applies at once.",
        },
        {
          dir: "select",
          name: "Select",
          lead: "A select picks one option from a list that opens under it.",
        },
        {
          dir: "native-select",
          name: "Native Select",
          lead: "A native select is the browser's own select, for places where the system list works better.",
        },
        {
          dir: "combobox",
          name: "Combobox",
          lead: "A combobox picks one or several options from a list that people narrow by typing.",
          pattern: "patterns/pickers.md",
        },
        {
          dir: "slider",
          name: "Slider",
          lead: "A slider picks a value or a range by dragging along a track.",
        },
        {
          dir: "calendar",
          name: "Calendar",
          lead: "A calendar picks a day or a span of days from a month grid.",
        },
        {
          dir: "date-picker",
          name: "Date Picker",
        },
      ],
    },
    {
      title: "Text Inputs",
      pages: [
        {
          dir: "input",
          name: "Input",
          lead: "An input takes one line of text.",
        },
        {
          dir: "input-group",
          name: "Input Group",
          lead: "An input group joins an input with icons, text, or buttons inside one edge.",
        },
        {
          dir: "input-otp",
          name: "Input OTP",
          lead: "An OTP input takes a one-time code, one character in each slot.",
        },
        {
          dir: "textarea",
          name: "Textarea",
          lead: "A textarea takes several lines of text.",
        },
        {
          dir: "field",
          name: "Field",
          lead: "A field puts a label, a control, help text, and an error together.",
        },
        {
          dir: "label",
          name: "Label",
          lead: "A label names a control and focuses it when people click it.",
        },
      ],
    },
    {
      title: "Files and Media",
      pages: [
        {
          dir: "avatar",
          name: "Avatar",
          lead: "An avatar shows the picture of a person or a record, or its initials when it has none.",
        },
        {
          dir: "attachment",
          name: "Attachment",
          lead: "An attachment shows a file added to a message, with its name and type.",
        },
        {
          dir: "carousel",
          name: "Carousel",
          lead: "A carousel shows a set of items one view at a time, with buttons to move between them.",
        },
        {
          dir: "aspect-ratio",
          name: "Aspect Ratio",
          lead: "Aspect Ratio keeps content, such as an image, at a set ratio of width to height.",
        },
      ],
    },
    {
      title: "Lists and Tables",
      pages: [
        {
          dir: "table",
          name: "Table",
          lead: "A table shows records in rows and columns.",
        },
        {
          dir: "data-table",
          name: "Data Table",
          lead: "A data table is a table with sorting, filtering, column choice, and paging built in.",
          pattern: "patterns/tables.md",
        },
      ],
    },
    {
      title: "Charts",
      pages: [
        {
          dir: "chart",
          name: "Chart",
          lead: "A chart shows numbers as bars, lines, or areas, with the shared axes, grid, and tooltip.",
        },
      ],
    },
    {
      title: "Chat",
      pages: [
        {
          dir: "message",
          name: "Message",
          lead: "A message is one turn in a chat, with the sender's picture and the text.",
        },
        {
          dir: "bubble",
          name: "Bubble",
          lead: "A bubble holds the text of one chat message.",
        },
        {
          dir: "marker",
          name: "Marker",
          lead: "A marker labels a point in a chat, such as Today or Conversation started.",
        },
      ],
    },
    {
      title: "Layout",
      pages: [
        {
          dir: "separator",
          name: "Separator",
          lead: "A separator draws a line between groups of content.",
        },
        {
          dir: "scroll-area",
          name: "Scroll Area",
          lead: "A scroll area scrolls its content with a thin scrollbar.",
        },
        {
          dir: "resizable",
          name: "Resizable",
          lead: "Resizable panels let people drag the line between two panels to change their sizes.",
        },
        {
          dir: "direction",
          name: "Direction",
          lead: "Direction sets whether content runs left to right or right to left.",
        },
      ],
    },
  ],
}

// Each component's file, so its lead is written once, in the file.
const COMPONENT_FILES = import.meta.glob<string>(
  "../../plugins/aperia-ds5/skills/design/components/*.md",
  { query: "?raw", import: "default", eager: true }
)

/** A component's file in the skill (`components/<dir>.md`), or undefined when it has none. */
export const componentFileText = (dir: string) =>
  COMPONENT_FILES[`../../plugins/aperia-ds5/skills/design/components/${dir}.md`]

/** A file's lead as plain text: its first paragraph, without link targets or a closing "See …" sentence. */
function plainLead(text: string) {
  const paragraph = text
    .split(/\n\s*\n/)
    .find((block) => block.trim() && !block.trim().startsWith("#"))
  return paragraph
    ?.replace(/\s*\n\s*/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s*See [^.]+\.$/, "")
    .trim()
}

for (const group of COMPONENTS.groups ?? [])
  for (const page of group.pages) {
    const file = componentFileText(page.dir)
    const lead = file && plainLead(file)
    if (lead) page.lead = lead
  }

export const PATTERNS: Section<SkillPage> = {
  title: "Patterns",
  lead: "Patterns show how components combine into the parts of a screen that every Aperia app shares, such as a list's toolbar or a record's history.",
  groups: [
    {
      title: "Navigation",
      pages: [
        { file: "patterns/global-search.md" },
        { file: "patterns/notifications.md" },
      ],
    },
    {
      title: "Content",
      pages: [
        { file: "patterns/page-header.md" },
        { file: "patterns/banner-alerts.md" },
        { file: "patterns/cards-and-tiles.md" },
        { file: "patterns/charts.md" },
        { file: "patterns/details.md" },
        { file: "patterns/status.md" },
        { file: "patterns/history.md" },
        { file: "patterns/people-and-pictures.md" },
      ],
    },
    {
      title: "Lists",
      pages: [
        { file: "patterns/list-toolbar.md" },
        { file: "patterns/filters.md" },
        { file: "patterns/sort.md" },
        { file: "patterns/paging.md" },
        { file: "patterns/tables.md" },
        { file: "patterns/selecting-rows.md" },
        { file: "patterns/reordering.md" },
      ],
    },
    {
      title: "Editing",
      pages: [
        { file: "patterns/buttons-and-actions.md" },
        { file: "patterns/forms-in-sheets.md" },
        { file: "patterns/pickers.md" },
        { file: "patterns/confirmations-and-delete.md" },
        { file: "patterns/files-and-images.md" },
      ],
    },
  ],
}

export const EXAMPLES: Section<SkillPage> = {
  title: "Examples",
  lead: "Examples show the Aperia apps before and after aperia-ds5.",
  groups: [
    {
      title: "Apps",
      pages: [{ file: "examples/titan-and-sales-portal.md" }],
    },
  ],
}

export const SKILL_SECTIONS = [
  GET_STARTED,
  FOUNDATIONS,
  STYLES,
  PATTERNS,
  EXAMPLES,
]

/** Every page of a section, with the group it sits in ("" for none). */
export function pagesOf<P>(section: Section<P>) {
  return [
    ...(section.pages ?? []).map((page) => ({ page, group: "" })),
    ...(section.groups ?? []).flatMap((group) =>
      group.pages.map((page) => ({ page, group: group.title }))
    ),
  ]
}

/** Storybook's id for a title: lowercase, every run of other characters one dash. */
export const storyId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

/** A skill page's sidebar title, from its section, its group and the "# Title" of its file. */
export function skillTitle(file: string, pageTitle: string) {
  for (const section of SKILL_SECTIONS)
    for (const { page, group } of pagesOf(section))
      if (page.file === file)
        return [section.title, group, pageTitle].filter(Boolean).join("/")
  return undefined
}

/** A component's sidebar title. */
export const componentTitle = (group: string, name: string) =>
  `Components/${group}/${name}`
