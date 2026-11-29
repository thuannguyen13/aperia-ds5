import * as React from "react"
import type { ReactNode } from "react"
import {
  ArgTypes,
  Controls,
  Description,
  Primary,
  Source,
  Stories,
  useOf,
} from "@storybook/addon-docs/blocks"
import { COMPONENTS, componentTitle } from "./site"
import { Canvas } from "./blocks"
import {
  Code,
  DocTable,
  DocTD,
  DocTH,
  GENERATED,
  SkillDoc,
  fileText,
  hasGenerated,
  titleOf,
} from "./skill-doc"
import { cn as cx } from "aperia-ds5/utils"
import { Alert, AlertDescription, AlertTitle } from "aperia-ds5"
import { InfoIcon } from "lucide-react"

// A component's one home, one page per component, rendered from its page file (`pages/components/<dir>.md`): the
// title and lead, its guidance in the Overview and Guidelines tabs, and its Code tab. The Code tab is the developer page
// when the file has a generated part, and Storybook's stories and props otherwise. `ComponentPage` is the docs page set
// in .storybook/preview.tsx; a component whose page adds live examples to its guidance attaches an .mdx to its stories
// (`<Meta of>`) that renders `ComponentHome`.

// Headings inside Storybook's blocks, sized to the page's own.
const BLOCK_HEADINGS =
  "mt-8 [&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h3]:mt-10 [&_h3]:mb-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:tracking-[-0.014em] [&_h4]:mt-8 [&_h4]:mb-2 [&_h4]:text-base [&_h4]:font-semibold"

// ---------------------------------------------------------------------------------------------------------------------
// The developer page: a preview with its code, Usage, Examples with code, and Props. Its content comes from
// scripts/component-docs.mjs, which reads the stories file and the prop types; the same script writes the Markdown that
// ships for agents, so the page and the Markdown cannot differ.

/** What scripts/component-docs.mjs reads from a stories file. */
type ComponentDocs = {
  title: string
  component?: string
  description?: string
  pattern?: { file: string; title: string }
  import: string
  usage: string
  shared: string
  examples: { key: string; name: string; caption?: string; code: string }[]
  props: { component: string; rows: PropRow[] }[]
}

// Each stories file's docs, loaded when its page opens (the Vite plugin in .storybook/main.ts answers the query).
const DOCS = import.meta.glob<ComponentDocs>(
  "../../components/ui/**/*.stories.tsx",
  { query: "?component-docs", import: "default" }
)

/** Whether a component's file has a generated part, which makes its Code tab the developer page. */
const isDeveloperPage = (dir?: string) =>
  Boolean(dir && hasGenerated(fileText(`components/${dir}.md`)))

/** A stories file's path, as Storybook gives it (`./components/ui/x/x.stories.tsx`), as DOCS keys it. */
const docsKey = (fileName?: string) =>
  fileName ? `../../${fileName.replace(/^\.\//, "")}` : undefined
const dirOf = (fileName?: string) => fileName?.split("/").at(-2)

function useComponentDocs(fileName?: string) {
  const key = docsKey(fileName)
  const load = key ? DOCS[key] : undefined
  // Undefined while it loads; null when there are none, such as before Storybook restarts with the plugin.
  const [docs, setDocs] = React.useState<ComponentDocs | null | undefined>(
    load ? undefined : null
  )
  React.useEffect(() => {
    let live = true
    if (!load) setDocs(null)
    else
      load().then(
        (loaded) =>
          live && setDocs(Array.isArray(loaded?.examples) ? loaded : null),
        () => live && setDocs(null)
      )
    return () => {
      live = false
    }
  }, [load])
  return docs
}

type Resolved = {
  type: string
  csfFile?: { moduleExports: Record<string, unknown> }
  preparedMeta?: {
    parameters?: { fileName?: string }
  }
}

/**
 * A component's developer page, from its stories file: the first example with its code one click away, Usage, every
 * other example with its caption and code, and Props (the component's table with its controls, then one table per
 * subcomponent). `level` is the heading level of its sections: 2 on the component's home, 3 inside a pattern page.
 */
type PropRow = {
  name: string
  type?: string
  default?: string
  required: boolean
  description?: string
}

/** Text whose `backticked` parts are drawn as inline code, as the Markdown pages draw them. */
function Inline({ text }: { text?: string }) {
  if (!text) return null
  return (
    <>
      {text
        .split(/`([^`]+)`/)
        .map((part, at) => (at % 2 ? <Code key={at}>{part}</Code> : part))}
    </>
  )
}

/** One component's props, from the rows the Markdown prints, so both show the same types and words. */
function PropsTable({ rows }: { rows: PropRow[] }) {
  const code = "font-mono text-[0.8125rem] text-foreground"
  return (
    // Wide enough that each column stays readable; on a phone the table scrolls inside its frame.
    <DocTable className="min-w-[40rem]">
      <thead>
        <tr>
          <DocTH>Prop</DocTH>
          <DocTH>Type</DocTH>
          <DocTH>Default</DocTH>
          <DocTH>Description</DocTH>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <DocTD className={cx(code, "whitespace-nowrap")}>
              {row.name}
              {row.required && (
                <span className="text-destructive" aria-label="required">
                  *
                </span>
              )}
            </DocTD>
            <DocTD className={code}>{row.type}</DocTD>
            <DocTD className={code}>{row.default ?? "–"}</DocTD>
            <DocTD>
              <Inline text={row.description} />
            </DocTD>
          </tr>
        ))}
      </tbody>
    </DocTable>
  )
}

/**
 * The first story's controls, under its preview: only the props with a working control, since the Props section lists
 * every prop. Shows nothing when no prop has a control.
 */
function PreviewControls({ story }: { story: unknown }) {
  const resolved = useOf(story as never, ["story"]) as {
    story: { argTypes: Record<string, { control?: unknown }> }
  }
  const include = Object.entries(resolved.story.argTypes)
    // Storybook keeps `control: false` as `{ disable: true }`.
    .filter(
      ([, argType]) =>
        argType.control && !(argType.control as { disable?: boolean }).disable
    )
    .map(([name]) => name)
  if (!include.length) return null
  // Storybook's table is wider than a phone; it scrolls inside its own box, not the page.
  return (
    <div className="overflow-x-auto p-px">
      <Controls of={story as never} include={include} />
    </div>
  )
}

/**
 * A component's developer page, from its stories file: the first example with its controls and its code one click
 * away, Usage, every other example with its caption and code, and Props (one table per component, the subcomponents
 * after it). `level` is the heading level of its sections: 2 on the component's home, 3 inside a pattern page.
 */
function DeveloperPage({
  docs,
  resolved,
  level,
}: {
  docs: ComponentDocs
  resolved: Resolved
  level: 2 | 3
}) {
  const H = `h${level}` as "h2" | "h3"
  const HSub = `h${level + 1}` as "h3" | "h4"
  const stories = resolved.csfFile?.moduleExports ?? {}
  const [first, ...rest] = docs.examples
  const tables = docs.props.filter((part) => part.rows.length > 0)
  const source = (code: string) => ({ code, language: "tsx" as const })
  return (
    <>
      {first && stories[first.key] ? (
        <>
          {first.caption && (
            <p className="my-3 text-base leading-6.5 text-foreground/80">
              <Inline text={first.caption} />
            </p>
          )}
          <Canvas
            of={stories[first.key]}
            source={source(first.code)}
            sourceState="hidden"
          />
          <PreviewControls story={stories[first.key]} />
        </>
      ) : null}
      <H>Usage</H>
      <Source code={docs.import} language="tsx" />
      <Source code={docs.usage} language="tsx" />
      {rest.length > 0 && <H>Examples</H>}
      {rest.length > 0 && docs.shared && (
        <>
          <p className="my-3 text-base leading-6.5 text-foreground/80">
            The examples share this code.
          </p>
          <Source code={docs.shared} language="tsx" />
        </>
      )}
      {rest.map((example) =>
        stories[example.key] ? (
          <section key={example.key}>
            <HSub>{example.name}</HSub>
            {example.caption && (
              <p className="my-3 text-base leading-6.5 text-foreground/80">
                <Inline text={example.caption} />
              </p>
            )}
            <Canvas
              of={stories[example.key]}
              source={source(example.code)}
              sourceState="hidden"
            />
          </section>
        ) : null
      )}
      {tables.length > 0 && <H>Props</H>}
      {tables.map((part) => (
        <section key={part.component}>
          {docs.props.length > 1 && <HSub>{part.component}</HSub>}
          <PropsTable rows={part.rows} />
        </section>
      ))}
    </>
  )
}

/** The live part of a component's home: the developer page when its file has a generated part, else Storybook's. */
export function ComponentCode() {
  const resolved = useOf("meta") as Resolved
  const fileName = resolved.preparedMeta?.parameters?.fileName
  const dir = dirOf(fileName)
  const developer = isDeveloperPage(dir)
  const docs = useComponentDocs(developer ? fileName : undefined)
  if (developer && docs !== null)
    return (
      <div className={BLOCK_HEADINGS}>
        {docs && <DeveloperPage docs={docs} resolved={resolved} level={2} />}
      </div>
    )
  return (
    <div className={BLOCK_HEADINGS}>
      <Description />
      <Primary />
      <Controls />
      <Stories title="Examples" includePrimary={false} />
    </div>
  )
}

/** Every component in the site map, with its sidebar title. */
const ENTRIES =
  COMPONENTS.groups?.flatMap((group) =>
    group.pages.map((page) => ({
      ...page,
      title: componentTitle(group.title, page.name),
    }))
  ) ?? []

/**
 * A component's page source: its file, or its name and lead while it has none, and the link to the page that holds its
 * guidance (`pattern` in site.ts), which `SkillDoc` shows as a labeled link apart from the lead.
 */
function pageSource(dir: string, name: string) {
  const entry = ENTRIES.find((page) => page.dir === dir)
  const path = `components/${dir}.md`
  const file = fileText(path)
  let source = file
    ? file.replace(GENERATED, "\n")
    : `# ${entry?.name ?? name}\n\n${entry?.lead ?? ""}\n`
  // A `soon` component's file holds its title, its lead and one coming-soon line (check-docs holds it to that). The
  // line moves into the notice, so the page does not say it twice.
  let notice: string | undefined
  if (entry?.soon && file) {
    const blocks = source.trim().split(/\n\s*\n/)
    notice = blocks.length > 2 ? blocks.pop() : undefined
    source = `${blocks.join("\n\n")}\n`
  }
  const guidance = entry?.pattern
    ? {
        title: titleOf(entry.pattern) ?? entry.pattern,
        href: file ? `../${entry.pattern}` : entry.pattern,
      }
    : undefined
  return { source, path: file ? path : undefined, guidance, notice }
}

/** A component's home: its file in tabs, with the Code tab last. An .mdx passes its live examples in `after`. */
export function ComponentHome({
  guide,
  dir,
  name = "",
  after,
}: {
  /** The component's file from the pages' folder (docs/design-language/pages) (`components/sidebar.md`), as an .mdx names it. */
  guide?: string
  dir?: string
  name?: string
  after?: Record<string, ReactNode>
}) {
  const folder = dir ?? guide?.match(/^components\/(.+)\.md$/)?.[1] ?? ""
  const { source, path, guidance, notice } = pageSource(folder, name)
  return (
    <SkillDoc
      source={source}
      path={path}
      guidance={guidance}
      notice={
        notice && (
          <Alert>
            <InfoIcon />
            <AlertTitle>Docs coming soon</AlertTitle>
            <AlertDescription>{notice}</AlertDescription>
          </Alert>
        )
      }
      after={after}
      code={<ComponentCode />}
    />
  )
}

/** The docs page of every component: its home, found by its sidebar title in the site map. */
export function ComponentPage() {
  const meta = useOf("meta") as Resolved & {
    preparedMeta?: { title?: string }
  }
  const title = meta.preparedMeta?.title ?? ""
  const entry = ENTRIES.find((page) => page.title === title)
  const dir = entry?.dir ?? dirOf(meta.preparedMeta?.parameters?.fileName)
  return (
    <ComponentHome dir={dir} name={entry?.name ?? title.split("/").pop()} />
  )
}

/** A CSF file as an .mdx imports it (`import * as Stories from "…stories"`). */
type StoriesFile = Record<string, unknown> & { default: unknown }

/** "SameColumnTwice" → "Same Column Twice", as Storybook names a story from its export. */
const storyName = (key: string) =>
  key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase())

/** One component a pattern ships: the developer page in the pilot, else its description, props, and every story. */
function PatternComponent({
  name,
  stories,
}: {
  name: string
  stories: StoriesFile
}) {
  const resolved = useOf(stories, ["meta"]) as Resolved
  const fileName = resolved.preparedMeta?.parameters?.fileName
  const dir = dirOf(fileName)
  const developer = isDeveloperPage(dir)
  const docs = useComponentDocs(developer ? fileName : undefined)
  if (developer && docs !== null)
    return (
      <section>
        <h2>{name}</h2>
        {/* The component's lead, from its file, as plain text. */}
        {docs?.description && (
          <p className="my-3 text-base leading-6.5 text-foreground/80">
            {docs.description
              .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
              .replace(/`([^`]+)`/g, "$1")}
          </p>
        )}
        {docs && <DeveloperPage docs={docs} resolved={resolved} level={3} />}
      </section>
    )
  return (
    <section>
      <h2>{name}</h2>
      <Description of={stories} />
      <ArgTypes of={stories} />
      {Object.keys(stories)
        .filter((key) => key !== "default" && !key.startsWith("__"))
        .map((key) => (
          <div key={key}>
            <h3>{storyName(key)}</h3>
            <Description of={stories[key]} />
            <Canvas of={stories[key]} />
          </div>
        ))}
    </section>
  )
}

/**
 * The components a pattern ships, on its page's Code tab: each one's name, description, props, and every story. A
 * pattern's components have no card in the Components index; their stories are hidden from the sidebar and live here,
 * so the pattern's guidance and its code sit on one page. The .mdx must import each stories file, so Storybook loads it.
 */
export function PatternCode({
  components,
}: {
  components: { name: string; stories: StoriesFile }[]
}) {
  return (
    <div className={BLOCK_HEADINGS}>
      {components.map(({ name, stories }) => (
        <PatternComponent key={name} name={name} stories={stories} />
      ))}
    </div>
  )
}
