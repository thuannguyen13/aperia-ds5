import { useState } from "react"
import {
  Button,
  FileDrop,
  FilePicker,
  Field,
  FieldLabel,
  storedFile,
  type PickedFile,
} from "aperia-ds5"
import { Anatomy } from "../anatomy"
import { DoDont } from "../blocks"

// The Anatomy drawing of the Files and Images page: a form with files that hold one saved image and one saved file, drawn inline since nothing opens a panel. Each part is marked in the order of the part list in
// files-and-images.md. The page's rule examples sit here too.

const MB = 1024 * 1024

const LOGO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="#0f766e"/><path d="M20 34h24M32 22v24" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>'
  )

const href = () => "#"
const upload = async () => "Not uploaded in the docs."

function Form() {
  const [files, setFiles] = useState<PickedFile[]>([
    {
      ...storedFile({ id: 2, name: "Northwind-logo.svg", size: 2_400 }),
      preview: LOGO,
    },
    storedFile({
      id: 1,
      name: "Northwind-processing-statement.pdf",
      size: 812_400,
    }),
  ])
  return (
    <div className="flex w-[28rem] flex-col gap-6 surface p-6">
      <Field>
        <FieldLabel htmlFor="anatomy-files">Attachments</FieldLabel>
        <div id="anatomy-file-picker">
          <FilePicker
            id="anatomy-files"
            label="Attachments"
            files={files}
            onChange={setFiles}
            max={5}
            maxSize={4 * MB}
            hint="PDF, XLSX, or an image, up to 4 MB each."
            upload={upload}
            href={href}
          />
        </div>
      </Field>
    </div>
  )
}

const FILE_PICKER = "#anatomy-file-picker"

export const filesAndImagesAnatomy = (
  <Anatomy
    targets={{
      1: { selector: `${FILE_PICKER} [data-slot=attachment]`, side: "left" },
      2: {
        selector: `${FILE_PICKER} [data-slot=attachment-action]`,
        side: "right",
      },
      3: { selector: `${FILE_PICKER} label`, side: "left" },
      4: {
        selector: `${FILE_PICKER} [data-slot=field-description]`,
        side: "bottom",
      },
    }}
  >
    <div className="px-10 py-4">
      <Form />
    </div>
  </Anatomy>
)

const narrow = "w-full max-w-60"

// A refused file and a saved one, as files on a form list them; no upload, so no drop zone.
const listed: PickedFile[] = [
  {
    key: "refused",
    name: "Q3 report.pdf",
    size: 6 * MB,
    state: "failed",
    staged: false,
    error: "Q3 report.pdf is over 4 MB.",
  },
]

export const filesAndImagesExamples = {
  "Say what the drop zone accepts": (
    <DoDont
      good={
        <div className={narrow}>
          <FileDrop
            id="do-drop"
            label="Import file"
            hint="CSV or XLSX, up to 5,000 rows."
            onFiles={() => {}}
          />
        </div>
      }
      bad={
        <div className={narrow}>
          <FileDrop id="dont-drop" label="Import file" onFiles={() => {}} />
        </div>
      }
    />
  ),
  "Keep a refused file in the list, with its reason": (
    <DoDont
      good={
        <div className={narrow}>
          <FilePicker
            id="do-refused"
            label="Files"
            files={listed}
            onChange={() => {}}
            max={5}
            href={href}
            readOnly
          />
        </div>
      }
      bad={
        <div className={narrow}>
          <div className="rounded-lg bg-popover px-3 py-2 text-sm shadow-md ring-[0.5px] ring-border">
            Upload failed.
          </div>
        </div>
      }
    />
  ),
  "Hold the save while a file uploads": (
    <DoDont
      good={
        <div className="flex items-center gap-3 text-sm">
          <span className="text-muted-foreground">Uploading</span>
          <Button disabled>Save</Button>
        </div>
      }
      bad={
        <div className="flex items-center gap-3 text-sm">
          <span className="text-muted-foreground">Uploading</span>
          <Button>Save</Button>
        </div>
      }
    />
  ),
}
