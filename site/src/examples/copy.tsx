import type { ReactNode } from "react"
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "aperia-ds5"
import { DoDont } from "../blocks"

// Live Do / Don't pairs for Copy and Message Templates, keyed by the rule's heading. The Name the action and Say what
// happened pairs, and the confirmation examples, are in foundations.tsx.

/** A message as a toast shows it, in the popover's own fill and edge. */
function Message({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-64 rounded-lg bg-popover p-3 text-sm text-popover-foreground shadow-md ring-[0.5px] ring-border">
      {children}
    </p>
  )
}

/** A card with a heading, a description, and a button, for the wording of each. */
function Titled({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: string
}) {
  return (
    <Card className="w-full max-w-64">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {action && (
        <CardFooter>
          <Button variant="outline" tabIndex={-1}>
            {action}
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}

/** A confirmation's words: its title, its line, and its two buttons. */
function Confirmation({
  title,
  message,
  cancel,
  action,
}: {
  title: string
  message?: string
  cancel: string
  action: string
}) {
  return (
    <Card className="w-full max-w-64">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {message && <CardDescription>{message}</CardDescription>}
      </CardHeader>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" tabIndex={-1}>
          {cancel}
        </Button>
        <Button tabIndex={-1}>{action}</Button>
      </CardFooter>
    </Card>
  )
}

/** Two lists that each have an Add button, saying it the same way (good) or in two ways (bad). */
function Lists({ same }: { same: boolean }) {
  return (
    <div className="grid w-full max-w-64 gap-3">
      {[
        ["Members", "Add Member"],
        ["Contacts", same ? "Add Contact" : "New Contact"],
      ].map(([title, action]) => (
        <div
          key={title}
          className="flex items-center justify-between gap-2 rounded-lg bg-card p-3 ring-[0.5px] ring-border"
        >
          <span className="text-sm font-medium">{title}</span>
          <Button variant="outline" tabIndex={-1}>
            {action}
          </Button>
        </div>
      ))}
    </div>
  )
}

export const copyMoreExamples = {
  "Name things in Title Case and say things in sentence case": (
    <DoDont
      good={
        <Titled
          title="Recent Activity"
          description="No tasks assigned to you."
        />
      }
      bad={
        <Titled
          title="Recent activity"
          description="No Tasks Assigned To You."
        />
      }
      goodNote="A name in Title Case, a message in sentence case."
      badNote="The two swapped."
    />
  ),
  "Ask with the action's name": (
    <DoDont
      good={
        <Confirmation
          title="Confirm Delete Project"
          message="This permanently deletes the project and its files."
          cancel="Cancel"
          action="Delete"
        />
      }
      bad={<Confirmation title="Are you sure?" cancel="No" action="Yes" />}
      goodNote="The action in the title and on its button."
      badNote="A question that names nothing."
    />
  ),
  "Say only what users need": (
    <DoDont
      good={<Message>Changes saved.</Message>}
      bad={
        <Message>
          Great! Your changes have been saved and will appear in your weekly
          report.
        </Message>
      }
      goodNote="Only the result."
      badNote="What the app does next."
    />
  ),
  "Use the same words as the app's other screens": (
    <DoDont
      good={<Lists same />}
      bad={<Lists same={false} />}
      goodNote="Add, on both lists."
      badNote="Add on one and New on the other."
    />
  ),
  "Remove internal labels": (
    <DoDont
      good={<span className="text-lg font-semibold">Prospects</span>}
      bad={
        <span className="flex items-center gap-2 text-lg font-semibold">
          Prospects <Badge variant="secondary">Demo Data</Badge>
        </span>
      }
      goodNote="The product only."
      badNote="An internal label."
    />
  ),
}

export const templateMoreExamples = {
  "Use the template's words": (
    <DoDont
      good={<Message>Note added.</Message>}
      bad={<Message>Your note has been successfully added!</Message>}
      goodNote="The template's words."
      badNote="Words the template does not have."
    />
  ),
}
