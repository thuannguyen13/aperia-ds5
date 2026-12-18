import type { Preview } from "@storybook/react-vite"
import { addons, useEffect } from "storybook/preview-api"
import { DOCS_RENDERED } from "storybook/internal/core-events"
import { TooltipProvider } from "../components/ui/tooltip/tooltip"
import "./preview.css"
import { docsTheme } from "./theme"
import { ComponentPage } from "../site/src/component-page"

// A docs page opens in the frame a story left in Dark, and a page with no story runs no decorator to undo it.
addons.getChannel().on(DOCS_RENDERED, () => document.documentElement.classList.remove("dark"))

const preview: Preview = {
  // Apps mount TooltipProvider once at the root, so stories get it here
  // instead of each story that renders a Tooltip wrapping its own.
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
    // The toolbar's Light/Dark switch, as an app switches: the `dark` class on <html>. It acts only when the switch
    // changes, so a story's own toggle (Account Menu) or a test that adds the class keeps its theme until then. A story
    // only: the docs pages' prose is styled for Light and turns white on white under `dark`.
    (Story, { globals, viewMode }) => {
      const dark = globals.theme === "dark" && viewMode === "story"
      useEffect(() => {
        document.documentElement.classList.toggle("dark", dark)
      }, [dark])
      return <Story />
    },
  ],
  globalTypes: {
    theme: {
      description: "Light or Dark",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  parameters: {
    layout: "centered",
    docs: {
      theme: docsTheme,
      // A component's one home: its guidance in tabs when it has a skill page, and its stories and props in Code.
      page: ComponentPage,
      // "On this page" beside each docs page, from its section and rule headings.
      toc: {
        headingSelector: "h2, h3",
        // Only the page's own headings: none from a live example or an embedded story.
        ignoreSelector: ".docs-story *, .skip-toc *",
        title: "On this page",
      },
    },
    options: {
      storySort: {
        method: "alphabetical",
        // The docs' site map (site/src/site.ts), written by `node scripts/sidebar-order.mjs --write`; `--check` checks it.
        // sidebar-order:start
        order: [
          "Get Started",
          [
            "Overview",
            "For Designers",
            "For Developers",
            "Changelog",
            "Status",
          ],
          "Foundations",
          [
            "Overview",
            "Accessibility",
            "Layout",
            ["App Shell", "Page Layout", "Screen Sizes"],
            "Visual",
            [
              "Color",
              "Typography",
              "Spacing and Sizes",
              "Surfaces and Elevation",
              "Motion",
              "Icons",
            ],
            "Content Design",
            ["Copy", "Message Templates", "Money and Numbers"],
            "States",
            [
              "Loading",
              "Saving and Feedback",
              "Errors and Validation",
              "Empty States",
              "Disabled With a Reason",
            ],
          ],
          "Components",
          [
            "Overview",
            "Actions",
            [
              "Button",
              "Button Group",
              "Toggle",
              "Toggle Group",
              "Dropdown Menu",
            ],
            "Communication",
            [
              "Alert",
              "Badge",
              "Toast",
              "Tooltip",
              "Hover Card",
              "Progress",
              "Spinner",
              "Skeleton",
              "Empty",
              "Kbd",
            ],
            "Containment",
            [
              "Card",
              "Item",
              "Dialog",
              "Alert Dialog",
              "Sheet",
              "Popover",
              "Accordion",
              "Collapsible",
              "Tabs",
            ],
            "Navigation",
            [
              "App Shell",
              "Sidebar",
              "Top Bar",
              "Breadcrumb",
              "Pagination",
              "Command",
            ],
            "Selection",
            [
              "Checkbox",
              "Radio Group",
              "Switch",
              "Select",
              "Combobox",
              "Slider",
              "Calendar",
              "Date Picker",
            ],
            "Text Inputs",
            ["Input", "Input Group", "Input OTP", "Textarea", "Field", "Label"],
            "Files and Media",
            ["Avatar", "Attachment"],
            "Lists and Tables",
            ["Table", "Data Table"],
            "Charts",
            ["Chart"],
            "Chat",
            ["Message", "Bubble", "Marker"],
            "Layout",
            ["Separator", "Scroll Area"],
          ],
          "Patterns",
          [
            "Overview",
            "Navigation",
            ["Global Search", "Notifications"],
            "Content",
            ["Page Header", "Charts", "Status"],
            "Lists",
            ["List Toolbar", "Filters", "Sort", "Paging", "Reordering"],
            "Editing",
            ["Forms in Sheets", "Confirmations and Delete", "Files and Images"],
          ],
          "Examples",
          ["Overview", "Apps", ["Titan and Sales Portal"]],
        ],
        // sidebar-order:end
      },
    },
  },
}

export default preview
