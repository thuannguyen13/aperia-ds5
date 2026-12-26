import * as React from "react"
import type { ReactNode } from "react"
import { Markdown } from "@storybook/addon-docs/blocks"
import {
  Badge,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ToggleGroup,
  ToggleGroupItem,
} from "aperia-ds5"
import { formatDate, formatCount } from "aperia-ds5/format"
import {
  CheckIcon,
  CircleDashedIcon,
  ClockIcon,
  EyeIcon,
  PencilIcon,
} from "lucide-react"
import status from "virtual:docs-status"
import notes from "virtual:status-notes"
import { ScrollTable, StatTile, TableGroupRow } from "./recipes"
import {
  REVIEWS,
  STATES,
  STATE_ORDER,
  isPublished,
  reviewOf,
  type ReviewState,
} from "./review"
import {
  COMPONENTS,
  EXAMPLES,
  FOUNDATIONS,
  GET_STARTED,
  PATTERNS,
  componentTitle,
  storyId,
  type Section,
  type SkillPage,
} from "./site"
import { MARKDOWN_OPTIONS, pageOf, titleOf } from "./skill-doc"
import PATTERN_COMPONENTS from "./pattern-components.json"

// The Status page (Get Started/Status): its words are pages/get-started/status.md, and each of its sections shows live
// data under its heading. Every row comes from the review list (review.json), the site map (site.ts), and the code
// (scripts/lib/status-data.mjs, served as `virtual:docs-status`), never from a copy. The owner's notes
// (docs/plans/status-notes.md) show on the dev server only: a production build gets no notes and no code that draws
// them.

// ── The pages, as the sidebar shows them ────────────────────────────────────────────────────────────────────────────

type DocRow = { key: string; title: string; href?: string }
type DocGroup = { title: string; rows: DocRow[] }

/** A page's address in Storybook, opened in the manager around the docs' frame. */
const hrefOf = (id?: string) => (id ? `./?path=/docs/${id}` : undefined)

/** A list key's title and link: a page file through the site map, a Storybook page by its sidebar title. */
function docRow(key: string): DocRow {
  if (key.endsWith(".md")) {
    const id = pageOf(key)
    const dir = key.match(/^components\/(.+)\.md$/)?.[1]
    const name =
      COMPONENTS.groups
        ?.flatMap((g) => g.pages)
        .find((page) => page.dir === dir)?.name ??
      (dir && (PATTERN_COMPONENTS as Record<string, { name: string }>)[dir]?.name)
    return {
      key,
      title: name || titleOf(key) || key,
      href: hrefOf(id && `${id}--docs`),
    }
  }
  // A docs page named under a component's stories, such as Build your own under Data Table.
  const parent = key.split("/").slice(0, -1).join("/")
  const name = key.split("/").pop() ?? key
  const component = COMPONENTS.groups?.some((g) =>
    g.pages.some((page) => componentTitle(g.title, page.name) === parent)
  )
  return {
    key,
    title: name,
    href: hrefOf(
      component ? `${storyId(parent)}--${storyId(name)}` : `${storyId(key)}--docs`
    ),
  }
}

/** A section of skill pages, its Overview first, then its pages outside a group, then each group. */
function skillGroups(section: Section<SkillPage>, extra: Record<string, string[]> = {}) {
  const groups: DocGroup[] = []
  const overview = `${section.title}/Overview`
  const top = [
    ...(overview in REVIEWS ? [overview] : []),
    ...(section.pages ?? []).flatMap((p) => [p.file, ...(extra[p.file] ?? [])]),
  ]
  if (top.length) groups.push({ title: section.title, rows: top.map(docRow) })
  for (const group of section.groups ?? [])
    groups.push({
      title: `${section.title} · ${group.title}`,
      rows: group.pages.map((p) => docRow(p.file)),
    })
  return groups
}

function docGroups(): DocGroup[] {
  const groups = [
    // Changelog sits after For Developers in the sidebar.
    ...skillGroups(GET_STARTED, {
      "get-started/for-developers.md": ["Get Started/Changelog"],
    }),
    ...skillGroups(FOUNDATIONS),
    { title: "Components", rows: [docRow("Components/Overview")] },
    ...(COMPONENTS.groups ?? []).map((group) => ({
      title: `Components · ${group.title}`,
      rows: group.pages.flatMap((page) => {
        const title = componentTitle(group.title, page.name)
        // A component's other docs pages, such as Build your own, follow it.
        const more = Object.keys(REVIEWS).filter((key) =>
          key.startsWith(`${title}/`)
        )
        return [docRow(`components/${page.dir}.md`), ...more.map(docRow)]
      }),
    })),
    {
      title: "Components · Pattern components",
      rows: Object.keys(PATTERN_COMPONENTS).map((dir) =>
        docRow(`components/${dir}.md`)
      ),
    },
    ...skillGroups(PATTERNS),
    ...skillGroups(EXAMPLES),
  ]
  // A page the list holds that the site map does not place, so no entry is ever left off this page.
  const placed = new Set(groups.flatMap((g) => g.rows.map((r) => r.key)))
  const rest = Object.keys(REVIEWS).filter((key) => !placed.has(key))
  if (rest.length) groups.push({ title: "Other", rows: rest.map(docRow) })
  return groups
}

const GROUPS = docGroups()
const ENTRIES = Object.entries(REVIEWS)

// ── Shared parts ────────────────────────────────────────────────────────────────────────────────────────────────────

const STATE_ICON: Record<ReviewState, ReactNode> = {
  reviewed: <CheckIcon data-icon="inline-start" />,
  changed: <PencilIcon data-icon="inline-start" />,
  "look-again": <EyeIcon data-icon="inline-start" />,
  unreviewed: <CircleDashedIcon data-icon="inline-start" />,
  "no-guidance": <ClockIcon data-icon="inline-start" />,
}
const STATE_VARIANT: Record<
  ReviewState,
  "default" | "secondary" | "outline" | "ghost"
> = {
  reviewed: "default",
  changed: "outline",
  "look-again": "outline",
  unreviewed: "secondary",
  "no-guidance": "ghost",
}

/** A review state as a badge, with its icon, so a state reads at a glance and without color. */
export function StateBadge({ state }: { state: ReviewState }) {
  return (
    <Badge variant={STATE_VARIANT[state]}>
      {STATE_ICON[state]}
      {STATES[state].label}
    </Badge>
  )
}

const Link = ({ href, children }: { href?: string; children: ReactNode }) =>
  href ? (
    <a
      href={href}
      target="_top"
      className="font-medium text-link underline decoration-link/30 underline-offset-4 hover:decoration-primary"
    >
      {children}
    </a>
  ) : (
    <span className="font-medium">{children}</span>
  )

const Inline = ({ text }: { text: string }) => (
  <Markdown options={{ ...MARKDOWN_OPTIONS, forceInline: true }}>{text}</Markdown>
)

const YesNo = ({ yes, no = "No" }: { yes: boolean | string; no?: string }) =>
  yes ? (
    <span>{yes === true ? "Yes" : yes}</span>
  ) : (
    <span className="text-muted-foreground">{no}</span>
  )

/** A live table as the docs show one: in a card, scrolling sideways on a narrow window. */
function StatusTable({
  label,
  head,
  children,
}: {
  label: string
  head: string[]
  children: ReactNode
}) {
  return (
    <Card className="py-0">
      <ScrollTable label={label}>
        <Table>
          <TableHeader>
            <TableRow>
              {head.map((cell) => (
                <TableHead key={cell}>{cell}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>{children}</TableBody>
        </Table>
      </ScrollTable>
    </Card>
  )
}

// ── The owner's notes, on the dev server only ───────────────────────────────────────────────────────────────────────

/** The notes file's sections, by their `##` heading. */
function notesSections(text: string | null) {
  return (text ?? "")
    .split(/^## /m)
    .slice(1)
    .map((part) => {
      const [heading, ...body] = part.split("\n")
      return { heading: heading.trim(), body: body.join("\n").trim() }
    })
}

/** How many questions wait for the owner: the numbered items of the notes' first section. */
const openQuestions = (text: string | null) =>
  (notesSections(text)[0]?.body.match(/^\d+\.\s/gm) ?? []).length

/**
 * The owner's notes: what waits for the owner, what is in progress, and what changed since the owner last looked (the
 * pages in the changed and look-again states, from the list, then the notes' own lines). A production build replaces
 * this with nothing, so none of it reaches the deployed site.
 */
const LocalOnly = import.meta.env.DEV
  ? function LocalOnly() {
      const sections = notesSections(notes)
      const looked = ENTRIES.filter(
        ([, entry]) => entry.state === "changed" || entry.state === "look-again"
      )
      const changedHeading = "Changed since you last looked"
      const shown = sections.some((s) => s.heading === changedHeading)
        ? sections
        : [...sections, { heading: changedHeading, body: "" }]
      return (
        <section
          aria-label="Local Notes"
          className="my-8 rounded-xl border border-dashed border-border p-5"
        >
          <p className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="outline">Local only</Badge>
            The dev server shows this part from docs/plans/status-notes.md. The
            deployed site never shows it.
          </p>
          {notes === null && (
            <p className="text-sm">
              There is no docs/plans/status-notes.md, so there are no notes.
            </p>
          )}
          {shown.map((section) => (
            <div key={section.heading} className="mt-6 first:mt-0">
              <h3 className="mb-2 text-lg font-semibold tracking-[-0.014em]">
                {section.heading}
              </h3>
              {section.heading === changedHeading && (
                <ul className="my-3 list-disc space-y-2 pl-6 text-base leading-6.5">
                  {looked.map(([key, entry]) => {
                    const row = docRow(key)
                    return (
                      <li key={key}>
                        <span className="inline-flex flex-wrap items-center gap-2">
                          <Link href={row.href}>{row.title}</Link>
                          <StateBadge state={entry.state} />
                        </span>{" "}
                        {entry.note}
                      </li>
                    )
                  })}
                </ul>
              )}
              {section.body && (
                <div className="text-base leading-6.5 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-6 [&_p]:my-3 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
                  <Markdown options={MARKDOWN_OPTIONS}>{section.body}</Markdown>
                </div>
              )}
            </div>
          ))}
        </section>
      )
    }
  : () => null

// ── The sections ────────────────────────────────────────────────────────────────────────────────────────────────────

/** Components in the library: every component with a page of its own or on a pattern page. */
const LIBRARY = [
  ...(COMPONENTS.groups ?? []).flatMap((g) => g.pages.map((p) => p.dir)),
  ...Object.keys(PATTERN_COMPONENTS),
]

/** At a glance: the counts, and the day the list last changed. On the dev server, the open questions too. */
export function AtAGlance() {
  const published = ENTRIES.filter(([key]) => isPublished(key))
  const changed = ENTRIES.filter(([, e]) => e.state === "changed").length
  const last = ENTRIES.map(([, e]) => e.date)
    .sort()
    .at(-1)
  const tested = status.components.filter((c) => c.tests > 0).length
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <StatTile
          label="Pages reviewed"
          value={`${published.length} of ${ENTRIES.length}`}
          hint={
            changed
              ? `${formatCount(changed, "page", "pages")} changed since review`
              : undefined
          }
        />
        <StatTile
          label="In Preview"
          value={ENTRIES.length - published.length}
          hint="Marked Preview on the deployed site"
        />
        <StatTile
          label="Components in the library"
          value={LIBRARY.length}
          hint={`${formatCount(status.components.length - LIBRARY.length, "more folder", "more folders")} used inside the library`}
        />
        <StatTile
          label="Behavior tests"
          value={status.behavior.tests}
          hint={`For ${formatCount(tested, "component", "components")}${status.behavior.knownBugs ? `, ${formatCount(status.behavior.knownBugs, "known bug", "known bugs")}` : ""}`}
        />
        {import.meta.env.DEV && (
          <StatTile
            label="Waiting on you (local only)"
            value={openQuestions(notes)}
            hint="Questions in docs/plans/status-notes.md"
          />
        )}
        <StatTile
          label="The review list last changed"
          value={last ? formatDate(last) : "Never"}
          hint="docs/review.json"
        />
      </div>
      <LocalOnly />
    </>
  )
}

type Filter = "all" | ReviewState

/** Every page with its state, its date and its note, grouped as the sidebar is, with a filter by state. */
export function DocumentationStatus() {
  const [filter, setFilter] = React.useState<Filter>("all")
  const count = (state: ReviewState) =>
    ENTRIES.filter(([, e]) => e.state === state).length
  const groups = GROUPS.map((group) => ({
    ...group,
    rows: group.rows.filter(
      (row) => filter === "all" || reviewOf(row.key).state === filter
    ),
  })).filter((group) => group.rows.length > 0)
  return (
    <>
      <dl className="my-5 grid gap-x-6 gap-y-3 sm:grid-cols-[max-content_1fr]">
        {STATE_ORDER.map((state) => (
          <React.Fragment key={state}>
            <dt>
              <StateBadge state={state} />
            </dt>
            <dd className="text-sm leading-6 text-foreground/80">
              {STATES[state].means}
            </dd>
          </React.Fragment>
        ))}
      </dl>
      <ToggleGroup
        type="single"
        required
        variant="outline"
        size="sm"
        value={filter}
        onValueChange={(value) => setFilter(value as Filter)}
        aria-label="Show the Pages in a State"
        className="my-4 flex-wrap"
      >
        <ToggleGroupItem value="all">All pages ({ENTRIES.length})</ToggleGroupItem>
        {STATE_ORDER.map((state) => (
          <ToggleGroupItem key={state} value={state}>
            {STATES[state].label} ({count(state)})
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <StatusTable
        label="Every page and its review state"
        head={["Page", "State", "Date", "Note"]}
      >
        {groups.map((group) => (
          <React.Fragment key={group.title}>
            <TableGroupRow colSpan={4}>{group.title}</TableGroupRow>
            {group.rows.map((row) => {
              const entry = reviewOf(row.key)
              return (
                <TableRow key={row.key}>
                  <TableCell>
                    <Link href={row.href}>{row.title}</Link>
                  </TableCell>
                  <TableCell>
                    <StateBadge state={entry.state} />
                  </TableCell>
                  <TableCell className="tabular-nums">
                    {entry.date ? formatDate(entry.date) : ""}
                  </TableCell>
                  <TableCell className="min-w-64 whitespace-normal">
                    {entry.note}
                  </TableCell>
                </TableRow>
              )
            })}
          </React.Fragment>
        ))}
      </StatusTable>
    </>
  )
}

/** The docs groups of the components, then the folders that have no page of their own. */
function componentGroups() {
  const byDir = new Map(status.components.map((c) => [c.dir, c]))
  const groups = [
    ...(COMPONENTS.groups ?? []).map((g) => ({
      title: g.title,
      dirs: g.pages.map((p) => p.dir),
    })),
    { title: "Pattern components", dirs: Object.keys(PATTERN_COMPONENTS) },
  ]
  const placed = new Set(groups.flatMap((g) => g.dirs))
  groups.push({
    title: "Used inside the library, with no page",
    dirs: status.components.map((c) => c.dir).filter((d) => !placed.has(d)),
  })
  return groups.map((g) => ({
    title: g.title,
    rows: g.dirs.flatMap((dir) => (byDir.has(dir) ? [byDir.get(dir)!] : [])),
  }))
}

/** One row per component folder: in the library, stories, guidance and its state, behavior tests, Figma. */
export function ComponentsStatus() {
  const site = new Map(
    (COMPONENTS.groups ?? []).flatMap((g) => g.pages.map((p) => [p.dir, p]))
  )
  return (
    <StatusTable
      label="Every component and what it has"
      head={[
        "Component",
        "In the library",
        "Stories",
        "Guidance",
        "Behavior tests",
        "Figma",
      ]}
    >
      {componentGroups().map((group) => (
        <React.Fragment key={group.title}>
          <TableGroupRow colSpan={6}>{group.title}</TableGroupRow>
          {group.rows.map((c) => {
            const page = site.get(c.dir)
            const name =
              page?.name ??
              (PATTERN_COMPONENTS as Record<string, { name: string }>)[c.dir]
                ?.name ??
              c.label
            const id = c.file && pageOf(c.file)
            const pattern = page?.pattern
            const patternId = pattern && pageOf(pattern)
            return (
              <TableRow key={c.dir}>
                <TableCell>
                  <Link href={hrefOf(id && `${id}--docs`)}>{name}</Link>
                </TableCell>
                <TableCell>
                  <YesNo yes={c.exported} no="Internal" />
                </TableCell>
                <TableCell>
                  <YesNo yes={c.stories} />
                </TableCell>
                <TableCell className="whitespace-normal">
                  {c.file ? (
                    <span className="flex flex-col items-start gap-1">
                      <StateBadge state={reviewOf(c.file).state} />
                      {pattern && (
                        <span className="text-xs text-muted-foreground">
                          Also on{" "}
                          <Link href={hrefOf(patternId && `${patternId}--docs`)}>
                            {titleOf(pattern)}
                          </Link>
                        </span>
                      )}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">No page</span>
                  )}
                </TableCell>
                <TableCell className="tabular-nums">
                  <YesNo
                    yes={
                      c.tests > 0 &&
                      `${c.tests}${c.knownBugs ? `, ${formatCount(c.knownBugs, "known bug", "known bugs")}` : ""}`
                    }
                    no="None"
                  />
                </TableCell>
                <TableCell>
                  {c.figma ? (
                    c.link ? (
                      <Link href={c.link}>Linked</Link>
                    ) : (
                      "Linked"
                    )
                  ) : (
                    <span className="text-muted-foreground">Not linked</span>
                  )}
                </TableCell>
              </TableRow>
            )
          })}
        </React.Fragment>
      ))}
    </StatusTable>
  )
}

/** The Code Connect table: every component folder, its stories, its templates and its Figma page. */
export function CodeConnectStatus() {
  const rows = status.components
  const stories = rows.filter((r) => r.stories).length
  const linked = rows.filter((r) => r.figma).length
  return (
    <>
      <p className="my-4 text-base leading-6.5 text-foreground/80">
        {rows.length} component folders. {stories} of {rows.length} have
        stories, and {linked} of {rows.length} are linked to Figma by Code
        Connect.
      </p>
      <StatusTable
        label="Code Connect for every component folder"
        head={["Component", "Stories", "Code Connect", "Figma"]}
      >
        {rows.map((r) => (
          <TableRow key={r.dir}>
            <TableCell className="font-medium">{r.label}</TableCell>
            <TableCell>
              <YesNo yes={r.stories} />
            </TableCell>
            <TableCell>
              <YesNo
                yes={
                  r.figma &&
                  (r.templates
                    ? formatCount(r.templates, "template", "templates")
                    : "Yes")
                }
              />
            </TableCell>
            <TableCell>
              {r.link ? (
                <a
                  href={r.link}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-link underline decoration-link/30 underline-offset-4 hover:decoration-primary"
                >
                  View Figma
                </a>
              ) : (
                <span className="text-muted-foreground">No page</span>
              )}
            </TableCell>
          </TableRow>
        ))}
      </StatusTable>
    </>
  )
}

/** What 0.4.0 removed, from CHANGELOG.md: its removal table, then its pattern pages. */
export function RemovedStatus() {
  const { rows, pages } = status.removed
  return (
    <>
      <StatusTable
        label="What 0.4.0 removed"
        head={["Removed", "Use instead"]}
      >
        {rows.map(([removed, instead]) => (
          <TableRow key={removed}>
            <TableCell className="min-w-48 whitespace-normal">
              <Inline text={removed} />
            </TableCell>
            <TableCell className="min-w-64 whitespace-normal">
              <Inline text={instead} />
            </TableCell>
          </TableRow>
        ))}
      </StatusTable>
      {pages && (
        <p className="my-5 text-base leading-6.5 text-foreground/80">
          <Inline text={pages} />
        </p>
      )}
    </>
  )
}
