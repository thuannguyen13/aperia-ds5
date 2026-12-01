# Attachment

An attachment shows a file with its name and a line of detail, so users can tell which file it is and where it stands without opening it.

## When to use

Use an attachment when both of these hold:
- The thing is a file with a name users read, which belongs to a record, a message, or a form.
- Users need its type, its size, or its upload state in view, or need to open it from where it is listed.

It fits the files on a form, such as a request's deliverables in a sheet, and the files of an email. It also fits a file
sent with a chat message. [Files and Images](../patterns/files-and-images.md) says how files are picked, dropped, and
uploaded.

## When not to use

- For picking files on a form, which also uploads them, lists them, and refuses the wrong ones, use a
  [File Picker](file-picker.md). It builds attachments for the app.
- For a zone that takes dropped files and reads them itself, such as an import, use a [File Drop](file-drop.md).
- For documents users compare by several details, such as owner, type, and date, use a [Table](table.md). An
  attachment holds a name and one line.
- For the picture of a record, such as a company's logo, use an [Avatar](avatar.md). An attachment is a file, not a
  record's identity.
- For a status such as Active, use a [Badge](badge.md).

## Behavior

### Layout and sizing

- An attachment is as wide as its name and its line, and never wider than its container. A name or a line too long for
  that width ends in "…". The attachment shows the full name nowhere else. See the long-text rule on
  [Screen Sizes](../foundations/screen-sizes.md).
- A vertical attachment is 120px wide when it holds a name.
- An image file shows its own picture in place of the icon. The picture is dimmed while the file uploads, processes, or
  is refused.
- A row of attachments is one line that never wraps. It scrolls sideways when the files are wider than the row, with no
  scrollbar showing.

### Interaction

- An attachment that opens its file is one target over the whole attachment. A click anywhere on it opens the file,
  except on its action buttons, which take their own clicks.
- Tab reaches the open target first, then each action button. The focus ring goes around the whole attachment.
- An attachment with no open target takes no focus and no click.
- A row that scrolls takes focus with Tab, and the arrow keys scroll it. A sideways wheel or a trackpad swipe scrolls
  it. A mouse wheel that only turns up and down does not.
- A screen reader hears the name and the line as plain text. The attachment does not announce a change of state. A
  spinner in its picture reads "Loading".

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Waiting | The file's icon, with its name, and a dashed border | Take the file off, or wait for it to upload |
| Uploading | The app's spinner in place of the icon, and the line under the name | Wait. The app holds the Remove button until it ends. |
| Processing | The app's spinner, and the line saying what is read | Wait |
| Refused | A red picture and a red line with the reason | Read the reason, then retry or take the file off |
| Done | The icon or picture, the name, and its size | Open the file when the app allows it, or take it off |

## The app decides

- Which line sits under the name, such as the file's size, "Uploading", or a refusal's reason.
- Which actions an attachment has, such as Remove or Retry, and whether each is held while the file uploads.
- Whether selecting an attachment opens the file, in a new tab or as a download.
- Whether an image file shows its picture or the file icon.
- Whether the files sit in a column, wrap, or scroll sideways.

## Options

### Upload states

| State | Where the file is | For |
|---|---|---|
| `idle` | Picked, and not sent | A file waiting to upload, such as "Ready to upload" |
| `uploading` | On its way | A file going up, with "Uploading" under its name |
| `processing` | Sent, and being read | A file the server reads after it arrives, such as "Reading document" |
| `error` | Refused | A file that did not go in, with the reason under its name |
| `done` | Saved | A file already on the record |

### Sizes

| Size | Height | For |
|---|---|---|
| `default` | 56px | Files in a list on a form |
| `sm` | 45px | Files in a card or a panel narrower than a form |
| `xs` | 41px | Small chips that wrap, such as an email's attachments |

### Orientations

| Orientation | What it shows | For |
|---|---|---|
| `horizontal` | The picture beside the name | A list of files, one on each line |
| `vertical` | The picture above the name | A row of files, each with its picture above its name |

### Media

| Media | What it shows | For |
|---|---|---|
| `icon` | A file-type icon, or a spinner | Any file that has no picture |
| `image` | The file's own picture, dimmed until it is done | An image file, such as a photo of a site |

## Choosing a size

The rules run in order.

| Rule | Why |
|---|---|
| Use `xs` for chips that wrap in a short place, such as an email's attachments. | Chips share a line, so a few files take one row. |
| Use `sm` for a list in a card or a panel narrower than a form. | Each file keeps its name and line in a narrow place. |
| Use `default` for every other list, such as deliverables in a sheet. | Each file's name, size, and refusal read in full. |

## Choosing an orientation

| Rule | Why |
|---|---|
| Use `horizontal` for a list with one file on each line. | The name and the line have the most room beside the picture. |
| Use `vertical` for a row of files that users scan for a picture. | The picture stands out, such as a page of photos. |

## Rules

### Show a failure with the error state

Set the error state, and the picture and the line under the name turn red together. A class that colors one part leaves the picture gray. See [Files and Images](../patterns/files-and-images.md) for the reason a refused file shows.

- **Do:** Show a refused file as an error attachment with its reason under its name.
- **Don't:** Keep a refused file in the done state and color its line red.

## Composition

- An attachment is an `Attachment` with an `AttachmentMedia`, an `AttachmentContent` holding an `AttachmentTitle` and an `AttachmentDescription`, and an `AttachmentActions` holding each `AttachmentAction`.
- An `AttachmentAction` is a ghost icon [`Button`](button.md), so it takes a tooltip and an `aria-label` as the tooltip rule on [Button](button.md) says. A Remove button names its file, such as "Remove Q3-statement.pdf".
- A Remove button takes `disabled` while its file uploads, and `type="button"` inside a form, so Enter in a field does not press it. See [Files and Images](../patterns/files-and-images.md) for the rule.
- An attachment that opens its file holds an `AttachmentTrigger` with `asChild` around the app's link, named for what it does, such as "Open Q3-statement.pdf".
- A [`Spinner`](spinner.md) goes in the `AttachmentMedia` of an `uploading` or `processing` attachment, because the attachment draws none.
- The app's own line says what happens, such as "Uploading". Nothing on an attachment marks an uploading file by itself.
- A list that shows every file at once is an `AttachmentGroup` with `flex-col`, or with `flex-wrap` and `overflow-visible`. The group's own row scrolls sideways and clips what reaches its edges.
- Files on a form come from [`FilePicker`](file-picker.md), which builds these parts for the app.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:d2d591615a20 -->

Guidance: [Files and Images](../patterns/files-and-images.md)

## Usage

```tsx
import {
  Attachment,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
} from "aperia-ds5"
```

```tsx
<Attachment state={state} size={size} orientation={orientation}>
  <AttachmentMedia>
    <FileTextIcon />
  </AttachmentMedia>
  <AttachmentContent>
    <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
    <AttachmentDescription>PDF, 2.4 MB</AttachmentDescription>
  </AttachmentContent>
  <AttachmentActions>
    <AttachmentAction aria-label="Remove">
      <XIcon />
    </AttachmentAction>
  </AttachmentActions>
</Attachment>
```

## Examples

### Default

A file with its icon, name, and type, and a button to remove it.

```tsx
import { FileTextIcon, XIcon } from "lucide-react"
import {
  Attachment,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
} from "aperia-ds5"

export function AttachmentDemo() {
  return (
    <Attachment state={state} size={size} orientation={orientation}>
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
        <AttachmentDescription>PDF, 2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  )
}
```

### States

The five stages of an upload.

```tsx
import { FileTextIcon, CircleAlertIcon, RotateCwIcon } from "lucide-react"
import {
  Attachment,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  Spinner,
  AttachmentActions,
  AttachmentAction,
} from "aperia-ds5"

export function AttachmentStates() {
  return (
    <div className="flex flex-col gap-3">
      <Attachment state="idle" size={size} orientation={orientation}>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
          <AttachmentDescription>Ready to upload</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="uploading" size={size} orientation={orientation}>
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
          <AttachmentDescription>Uploading, 64%</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="processing" size={size} orientation={orientation}>
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
          <AttachmentDescription>Reading document</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="error" size={size} orientation={orientation}>
        <AttachmentMedia>
          <CircleAlertIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
          <AttachmentDescription>Upload failed</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Retry">
            <RotateCwIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="done" size={size} orientation={orientation}>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
          <AttachmentDescription>PDF, 2.4 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </div>
  )
}
```

### Sizes

Three sizes, largest first.

```tsx
import { FileSpreadsheetIcon } from "lucide-react"
import {
  Attachment,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
} from "aperia-ds5"

export function AttachmentSizes() {
  return (
    <div className="flex flex-col gap-3">
      {(["default", "sm", "xs"] as const).map((size) => (
        <Attachment key={size} state={state} size={size}>
          <AttachmentMedia>
            <FileSpreadsheetIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>transactions-march.csv</AttachmentTitle>
            <AttachmentDescription>{size}</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      ))}
    </div>
  )
}
```

### Vertical

The icon above the name, for a row of attachments.

```tsx
import { FileTextIcon, XIcon } from "lucide-react"
import {
  Attachment,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
} from "aperia-ds5"

export function AttachmentVertical() {
  return (
    <Attachment state={state} size={size} orientation={orientation}>
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
        <AttachmentDescription>PDF, 2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  )
}
```

### With Image

An image file shows a thumbnail in place of the icon.

```tsx
import {
  Attachment,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
} from "aperia-ds5"

export function AttachmentWithImage() {
  return (
    <Attachment state={state} size={size} orientation={orientation}>
      <AttachmentMedia variant="image">
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop"
          alt="Uploaded receipt"
        />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>receipt.jpg</AttachmentTitle>
        <AttachmentDescription>JPG, 840 KB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  )
}
```

### Clickable

An attachment that opens the file when users select it.

```tsx
import { FileTextIcon, XIcon } from "lucide-react"
import {
  Attachment,
  AttachmentTrigger,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
} from "aperia-ds5"

export function AttachmentClickable() {
  return (
    <Attachment state={state} size={size} orientation={orientation}>
      <AttachmentTrigger aria-label="Open Q3-statement.pdf" />
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
        <AttachmentDescription>PDF, 2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  )
}
```

### Group

Attachments in one row that scrolls sideways.

```tsx
import { FileTextIcon, FileSpreadsheetIcon } from "lucide-react"
import {
  AttachmentGroup,
  Attachment,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  Spinner,
} from "aperia-ds5"

export function AttachmentGroup() {
  return (
    <AttachmentGroup className="max-w-md">
      <Attachment size={size} orientation={orientation}>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
          <AttachmentDescription>PDF, 2.4 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size={size} orientation={orientation}>
        <AttachmentMedia>
          <FileSpreadsheetIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>transactions-march.csv</AttachmentTitle>
          <AttachmentDescription>CSV, 312 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="uploading" size={size} orientation={orientation}>
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>dispute-letter.pdf</AttachmentTitle>
          <AttachmentDescription>Uploading, 30%</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  )
}
```

## Props

### Attachment

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state` | `"idle" \| "uploading" \| "processing" \| "error" \| "done"` | `"done"` | Where the file is in its upload. |
| `size` | `"default" \| "sm" \| "xs"` | `"default"` | How big the attachment is. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Whether the picture sits beside the name or above it. |

### AttachmentMedia

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"icon" \| "image"` | `"icon"` | An icon, or a picture of the file that fills the square. |

### AttachmentTrigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Draws the child, such as a link, as the trigger instead of a button. |
