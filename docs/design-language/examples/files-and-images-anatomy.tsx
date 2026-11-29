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
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"

// The Anatomy drawing of the Files and Images page: a form with files that hold one saved image and one saved file, drawn inline since nothing opens a panel. The page is in the shared-rules form
// (converted-pages.json), so the part list lives here, not in files-and-images.md. The page's rule examples sit here too.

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
    <div className="w-[28rem] max-w-full">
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

/** The page's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="File" optional>
    A row for one attached file, with an icon or a thumbnail, the file's name,
    and its size. It downloads when selected.
  </AnatomyPart>,
  <AnatomyPart name="Remove file button" optional>
    A trash icon button at the end of a file's row that takes the file off the
    list.
  </AnatomyPart>,
  <AnatomyPart name="Drop zone">
    A box with a dashed outline and an upload icon. It takes a dropped file, or
    opens the file chooser when selected.
  </AnatomyPart>,
  <AnatomyPart name="Hint" optional>
    A muted line under the drop zone that says what the zone accepts, such as
    "PDF or XLSX, up to 4 MB each."
  </AnatomyPart>,
]

export const filesAndImagesAnatomy = (
  <Anatomy
    legend={PARTS}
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

// A picker holding one saved file, in a layout, as the Options table shows it.
function Picker({ id, inline }: { id: string; inline?: boolean }) {
  const [files, setFiles] = useState<PickedFile[]>([
    storedFile({ id: 1, name: "Northwind-statement.pdf", size: 812_400 }),
  ])
  return (
    <div className="w-72">
      <FilePicker
        id={id}
        label="Attachments"
        files={files}
        onChange={setFiles}
        max={3}
        inline={inline}
        href={href}
        readOnly={false}
        upload={upload}
      />
    </div>
  )
}

export const filesAndImagesExamples = {
  "Drop zone selections": (
    <LiveOptions
      items={{
        "Left off": (
          <div className="w-64">
            <FileDrop id="one-file" label="File to import" onFiles={() => {}} />
          </div>
        ),
        multiple: (
          <div className="w-64">
            <FileDrop
              id="many-files"
              label="Merchant statements"
              multiple
              onFiles={() => {}}
            />
          </div>
        ),
      }}
    />
  ),
  "Picker layouts": (
    <LiveOptions
      items={{
        "Left off": <Picker id="list-picker" />,
        inline: <Picker id="inline-picker" inline />,
      }}
    />
  ),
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
