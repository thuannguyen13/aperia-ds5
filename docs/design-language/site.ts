// The docs' site map: every section, group and page in the order the sidebar shows them (Get Started, Foundations,
// Components, Patterns, Examples). Index pages, links between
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
  lead: "Foundations are the rules that apply across every screen, such as layout, color, type, content design, states, and accessibility.",
  pages: [{ file: "foundations/accessibility.md" }],
  groups: [
    {
      title: "Layout",
      pages: [
        { file: "foundations/app-shell.md" },
        { file: "foundations/page-layout.md" },
        { file: "foundations/screen-sizes.md" },
      ],
    },
    {
      title: "Visual",
      pages: [
        { file: "foundations/color.md" },
        { file: "foundations/typography.md" },
        { file: "foundations/spacing-and-sizes.md" },
        { file: "foundations/surfaces-and-elevation.md" },
        { file: "foundations/motion.md" },
        { file: "foundations/icons.md" },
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
          pattern: "patterns/buttons-and-actions.md",
        },
        {
          dir: "button-group",
          name: "Button Group",
        },
        {
          dir: "toggle",
          name: "Toggle",
        },
        {
          dir: "toggle-group",
          name: "Toggle Group",
        },
        {
          dir: "dropdown-menu",
          name: "Dropdown Menu",
        },
        {
          dir: "context-menu",
          name: "Context Menu",
        },
        {
          dir: "menubar",
          name: "Menubar",
        },
      ],
    },
    {
      title: "Communication",
      pages: [
        {
          dir: "alert",
          name: "Alert",
          pattern: "patterns/banner-alerts.md",
        },
        {
          dir: "badge",
          name: "Badge",
          pattern: "patterns/status.md",
        },
        {
          dir: "sonner",
          name: "Toast",
          pattern: "foundations/saving-and-feedback.md",
        },
        {
          dir: "tooltip",
          name: "Tooltip",
        },
        {
          dir: "hover-card",
          name: "Hover Card",
        },
        {
          dir: "progress",
          name: "Progress",
        },
        {
          dir: "spinner",
          name: "Spinner",
          pattern: "foundations/saving-and-feedback.md",
        },
        {
          dir: "skeleton",
          name: "Skeleton",
          pattern: "foundations/loading.md",
        },
        {
          dir: "empty",
          name: "Empty",
          pattern: "foundations/empty-states.md",
        },
        {
          dir: "kbd",
          name: "Kbd",
        },
      ],
    },
    {
      title: "Containment",
      pages: [
        {
          dir: "card",
          name: "Card",
          pattern: "patterns/cards-and-tiles.md",
        },
        {
          dir: "item",
          name: "Item",
        },
        {
          dir: "dialog",
          name: "Dialog",
          pattern: "patterns/forms-in-sheets.md",
        },
        {
          dir: "alert-dialog",
          name: "Alert Dialog",
          pattern: "patterns/confirmations-and-delete.md",
        },
        {
          dir: "sheet",
          name: "Sheet",
          pattern: "patterns/forms-in-sheets.md",
        },
        {
          dir: "drawer",
          name: "Drawer",
        },
        {
          dir: "popover",
          name: "Popover",
        },
        {
          dir: "accordion",
          name: "Accordion",
        },
        {
          dir: "collapsible",
          name: "Collapsible",
        },
        {
          dir: "tabs",
          name: "Tabs",
        },
      ],
    },
    {
      title: "Navigation",
      pages: [
        {
          dir: "app-shell",
          name: "App Shell",
          pattern: "foundations/app-shell.md",
        },
        {
          dir: "sidebar",
          name: "Sidebar",
          pattern: "foundations/app-shell.md",
        },
        {
          dir: "top-bar",
          name: "Top Bar",
          pattern: "foundations/app-shell.md",
        },
        {
          dir: "breadcrumb",
          name: "Breadcrumb",
        },
        {
          dir: "navigation-menu",
          name: "Navigation Menu",
        },
        {
          dir: "pagination",
          name: "Pagination",
        },
        {
          dir: "command",
          name: "Command",
        },
      ],
    },
    {
      title: "Selection",
      pages: [
        {
          dir: "checkbox",
          name: "Checkbox",
        },
        {
          dir: "radio-group",
          name: "Radio Group",
        },
        {
          dir: "switch",
          name: "Switch",
        },
        {
          dir: "select",
          name: "Select",
        },
        {
          dir: "native-select",
          name: "Native Select",
        },
        {
          dir: "combobox",
          name: "Combobox",
        },
        {
          dir: "slider",
          name: "Slider",
        },
        {
          dir: "calendar",
          name: "Calendar",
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
        },
        {
          dir: "input-group",
          name: "Input Group",
        },
        {
          dir: "input-otp",
          name: "Input OTP",
        },
        {
          dir: "textarea",
          name: "Textarea",
        },
        {
          dir: "field",
          name: "Field",
        },
        {
          dir: "label",
          name: "Label",
        },
      ],
    },
    {
      title: "Files and Media",
      pages: [
        {
          dir: "avatar",
          name: "Avatar",
          pattern: "patterns/people-and-pictures.md",
        },
        {
          dir: "attachment",
          name: "Attachment",
          pattern: "patterns/files-and-images.md",
        },
        {
          dir: "carousel",
          name: "Carousel",
        },
        {
          dir: "aspect-ratio",
          name: "Aspect Ratio",
        },
      ],
    },
    {
      title: "Lists and Tables",
      pages: [
        {
          dir: "table",
          name: "Table",
          pattern: "patterns/tables.md",
        },
        {
          dir: "data-table",
          name: "Data Table",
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
          pattern: "patterns/charts.md",
        },
      ],
    },
    {
      title: "Chat",
      pages: [
        {
          dir: "message",
          name: "Message",
        },
        {
          dir: "bubble",
          name: "Bubble",
        },
        {
          dir: "marker",
          name: "Marker",
        },
      ],
    },
    {
      title: "Layout",
      pages: [
        {
          dir: "separator",
          name: "Separator",
        },
        {
          dir: "scroll-area",
          name: "Scroll Area",
        },
        {
          dir: "resizable",
          name: "Resizable",
        },
        {
          dir: "direction",
          name: "Direction",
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

export const SKILL_SECTIONS = [GET_STARTED, FOUNDATIONS, PATTERNS, EXAMPLES]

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
