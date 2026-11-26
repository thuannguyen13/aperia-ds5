import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  FilePicker,
  storedFile,
  type PickedFile,
  type UploadFile,
} from "./file-picker"
import { fileSize } from "./file-size"
import { Field, FieldDescription, FieldLabel } from "../field/field"

const MB = 1024 * 1024

const meta: Meta<typeof FilePicker> = {
  title: "Pattern Components/FilePicker",
  // Shown on its pattern page's Code tab (site.ts), not in the sidebar or the Components index.
  component: FilePicker,
  tags: ["!dev"],
  argTypes: {
    files: { control: false },
    onChange: { control: false },
    upload: { control: false },
    href: { control: false },
    onRemove: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof FilePicker>

let nextId = 100
/** A stand-in upload: a second on the way, and a refusal for any file named with "virus". */
const upload: UploadFile = (file) =>
  new Promise((done) =>
    setTimeout(
      () =>
        done(
          /virus/i.test(file.name)
            ? `${file.name} was refused by the scanner.`
            : { id: nextId++, name: file.name, size: file.size }
        ),
      1000
    )
  )

const href = () => "#"

/** A stand-in picture, drawn once, so the stories need no network. */
const LOGO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#fff"/><circle cx="32" cy="32" r="22" fill="#0f766e"/><path d="M20 34h24M32 22v24" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>'
  )

const SAVED = [
  storedFile({
    id: 1,
    name: "Northwind-processing-statement.pdf",
    size: 812_400,
  }),
  storedFile({ id: 2, name: "Northwind-W9.pdf", size: 164_000 }),
]

/** Saved files above a drop zone that adds more. */
export const Default: Story = {
  render: function Render() {
    const [files, setFiles] = useState<PickedFile[]>(SAVED)
    return (
      <Field className="w-96">
        <FieldLabel htmlFor="deliverable-files">Files</FieldLabel>
        <FilePicker
          id="deliverable-files"
          label="Deliverable"
          files={files}
          onChange={setFiles}
          max={10}
          maxSize={4 * MB}
          hint="Any file, up to 4 MB each."
          upload={upload}
          href={href}
        />
      </Field>
    )
  },
}

/** One image, such as a logo, before one is picked. */
export const Empty: Story = {
  render: function Render() {
    const [files, setFiles] = useState<PickedFile[]>([])
    return (
      <Field className="w-96">
        <FieldLabel htmlFor="answer-logo">Merchant Logo</FieldLabel>
        <FilePicker
          id="answer-logo"
          label="Merchant Logo"
          files={files}
          onChange={setFiles}
          max={1}
          maxSize={4 * MB}
          accept="image/*"
          hint="An image, up to 4 MB."
          upload={upload}
          href={href}
        />
      </Field>
    )
  },
}

/** A single image, such as a logo, shown as its thumbnail. */
export const SingleImage: Story = {
  render: function Render() {
    const [files, setFiles] = useState<PickedFile[]>([
      {
        ...storedFile({ id: 3, name: "Northwind-logo.svg", size: 2_400 }),
        preview: LOGO,
      },
    ])
    return (
      <Field className="w-96">
        <FieldLabel htmlFor="merchant-logo">Merchant Logo</FieldLabel>
        <FilePicker
          id="merchant-logo"
          label="Merchant Logo"
          files={files}
          onChange={setFiles}
          max={1}
          maxSize={4 * MB}
          accept="image/*"
          hint="An image, up to 4 MB."
          upload={upload}
          href={href}
        />
      </Field>
    )
  },
}

/** One on its way, one refused before it went up, one refused by the server. */
export const States: Story = {
  render: function Render() {
    const [files, setFiles] = useState<PickedFile[]>([
      SAVED[0],
      {
        key: "uploading",
        name: "Q3-volume-report.xlsx",
        size: 2_400_000,
        state: "uploading",
        staged: false,
      },
      {
        key: "big",
        name: "site-walkthrough.mov",
        size: 48 * MB,
        state: "failed",
        staged: false,
        error: "site-walkthrough.mov is over 4 MB.",
      },
      {
        key: "refused",
        name: "invoice.exe",
        size: 90_000,
        state: "failed",
        staged: false,
        error: "invoice.exe could not be uploaded.",
      },
    ])
    return (
      <Field className="w-96">
        <FieldLabel htmlFor="request-files">Files</FieldLabel>
        <FilePicker
          id="request-files"
          label="Files"
          files={files}
          onChange={setFiles}
          max={10}
          maxSize={4 * MB}
          upload={upload}
          href={href}
        />
      </Field>
    )
  },
}

/** At its limit, the drop zone goes away. */
export const Full: Story = {
  render: function Render() {
    const [files, setFiles] = useState<PickedFile[]>(SAVED.slice(0, 1))
    return (
      <Field className="w-96">
        <FieldLabel htmlFor="contract">Signed Contract</FieldLabel>
        <FilePicker
          id="contract"
          label="Signed Contract"
          files={files}
          onChange={setFiles}
          max={1}
          upload={upload}
          href={href}
        />
      </Field>
    )
  },
}

/** An image on a form that cannot change it: the thumbnail and its download, with no trash button or drop zone. */
export const ImageReadOnly: Story = {
  render: () => (
    <Field className="w-96">
      <FieldLabel>Merchant Logo</FieldLabel>
      <FilePicker
        id="read-logo"
        label="Merchant Logo"
        files={[
          {
            ...storedFile({ id: 3, name: "Northwind-logo.svg", size: 2_400 }),
            preview: LOGO,
          },
        ]}
        onChange={() => {}}
        max={1}
        readOnly
        href={href}
      />
    </Field>
  ),
}

/** A disabled picker gives its reason under the drop zone. */
export const DisabledWithReason: Story = {
  render: function Render() {
    const [files, setFiles] = useState<PickedFile[]>([])
    return (
      <Field className="w-96">
        <FieldLabel htmlFor="onboarding-files">Files</FieldLabel>
        <FilePicker
          id="onboarding-files"
          label="Files"
          files={files}
          onChange={setFiles}
          max={10}
          disabled
          reason="Pick a merchant first."
          upload={upload}
          href={href}
        />
      </Field>
    )
  },
}

/** A read-only list shows downloads only, or the words in `none` when it has no files. */
export const ReadOnly: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-6">
      <Field>
        <FieldLabel>Files</FieldLabel>
        <FilePicker
          id="read-files"
          label="Files"
          files={SAVED}
          onChange={() => {}}
          max={10}
          readOnly
          href={href}
        />
      </Field>
      <Field>
        <FieldLabel>Attachments</FieldLabel>
        <FilePicker
          id="read-none"
          label="Files"
          files={[]}
          onChange={() => {}}
          max={10}
          readOnly
          none="No attachments"
          href={href}
        />
      </Field>
    </div>
  ),
}

/** An email's attachments: small chips that wrap, with the total under them. */
export const Inline: Story = {
  render: () => {
    const files = [
      ...SAVED,
      storedFile({ id: 3, name: "Pricing-proposal-v2.pdf", size: 1_350_000 }),
    ]
    const total = files.reduce((sum, file) => sum + file.size, 0)
    return (
      <Field className="w-[28rem]">
        <FieldLabel>Attachments</FieldLabel>
        <FilePicker
          id="email-files"
          label="Attachments"
          files={files}
          onChange={() => {}}
          max={10}
          readOnly
          inline
          href={href}
        />
        <FieldDescription>
          {fileSize(total)} of {fileSize(15 * MB)}
        </FieldDescription>
      </Field>
    )
  },
}
