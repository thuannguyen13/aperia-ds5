import { CircleAlertIcon, FileTextIcon, XIcon } from "lucide-react"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  Spinner,
} from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"

const PARTS = [
  <AnatomyPart name="Attachment">The box that holds one file.</AnatomyPart>,
  <AnatomyPart name="Picture">
    The file's icon or its own picture, or a spinner while it is on its way.
  </AnatomyPart>,
  <AnatomyPart name="Name">The file's name.</AnatomyPart>,
  <AnatomyPart name="Line">
    The line under the name, such as the file's size or the reason it was
    refused.
  </AnatomyPart>,
  <AnatomyPart name="Actions" optional>
    Buttons at the end, such as Remove.
  </AnatomyPart>,
]

// A landscape, so the thumbnail reads as a picture and not as an icon.
const PHOTO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#bfdbfe"/><circle cx="46" cy="18" r="7" fill="#fde68a"/><path d="M0 50 20 26l14 16 10-10 20 22v16H0z" fill="#0f766e"/><path d="M0 58 24 40l16 12 24-14v26H0z" fill="#115e59"/></svg>'
  )

type State = "idle" | "uploading" | "processing" | "error" | "done"

// The line under the name, as a file page writes it for each state.
const LINES: Record<State, string> = {
  idle: "Ready to upload",
  uploading: "Uploading",
  processing: "Reading document",
  error: "Upload failed",
  done: "PDF, 2.4 MB",
}

function File({
  state = "done",
  size,
  orientation,
  name = "Q3-statement.pdf",
  line,
}: {
  state?: State
  size?: "default" | "sm" | "xs"
  orientation?: "horizontal" | "vertical"
  name?: string
  line?: string
}) {
  return (
    <Attachment state={state} size={size} orientation={orientation}>
      <AttachmentMedia>
        {state === "uploading" || state === "processing" ? (
          <Spinner />
        ) : state === "error" ? (
          <CircleAlertIcon />
        ) : (
          <FileTextIcon />
        )}
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{name}</AttachmentTitle>
        <AttachmentDescription>{line ?? LINES[state]}</AttachmentDescription>
      </AttachmentContent>
      {(state === "done" || state === "idle") && (
        <AttachmentActions>
          <AttachmentAction aria-label={`Remove ${name}`}>
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      )}
    </Attachment>
  )
}

export const attachmentExamples = {
  Anatomy: (
    <Anatomy
      zoom={1.6}
      legend={PARTS}
      targets={{
        2: {
          selector: "[data-slot=attachment-media]",
          side: "top",
          align: "start",
        },
        3: {
          selector: "[data-slot=attachment-title]",
          side: "top",
          align: "center",
        },
        4: {
          selector: "[data-slot=attachment-description]",
          side: "bottom",
          align: "start",
        },
        5: {
          selector: "[data-slot=attachment-actions]",
          side: "top",
          align: "end",
        },
      }}
    >
      <div data-anatomy="1" data-anatomy-side="left" className="w-fit">
        <File />
      </div>
    </Anatomy>
  ),
  "Upload states": (
    <LiveOptions
      items={{
        idle: <File state="idle" />,
        uploading: <File state="uploading" />,
        processing: <File state="processing" />,
        error: <File state="error" />,
        done: <File />,
      }}
    />
  ),
  Sizes: (
    <LiveOptions
      items={{
        default: <File name="transactions.csv" line="CSV, 312 KB" />,
        sm: <File size="sm" name="transactions.csv" line="CSV, 312 KB" />,
        xs: <File size="xs" name="transactions.csv" line="CSV, 312 KB" />,
      }}
    />
  ),
  Orientations: (
    <LiveOptions
      items={{
        horizontal: <File />,
        vertical: <File orientation="vertical" />,
      }}
    />
  ),
  Media: (
    <LiveOptions
      items={{
        icon: <File />,
        image: (
          <Attachment>
            <AttachmentMedia variant="image">
              <img src={PHOTO} alt="" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>site-visit.jpg</AttachmentTitle>
              <AttachmentDescription>JPG, 840 KB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        ),
      }}
    />
  ),
  "Show a failure with the error state": (
    <DoDont
      good={<File state="error" line="invoice.exe could not be uploaded." />}
      bad={
        <Attachment state="done">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Q3-statement.pdf</AttachmentTitle>
            <AttachmentDescription className="text-destructive">
              invoice.exe could not be uploaded.
            </AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      }
    />
  ),
}
