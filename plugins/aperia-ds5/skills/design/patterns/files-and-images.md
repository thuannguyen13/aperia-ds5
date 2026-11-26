# Files and Images

Files and images let people attach files to a record and set its logo or picture, by dropping or choosing them. See [People and Pictures](people-and-pictures.md) for how a chosen picture shows.

## Principles

- A drop zone is a box with an upload icon that takes a dropped file, or opens the file chooser when selected. A hint under it says what it accepts.
- Files on a form are listed above the drop zone. Each shows an icon or a thumbnail, its name, and its size. It downloads when selected, and a trash button takes it off.
- Each file uploads as soon as it is picked, one at a time, with "Uploading" under its name. A file cannot be taken off while it uploads.
- A file is refused before it uploads when it is empty, over the size limit, or past the number allowed. The server may refuse it too. A refused file stays in the list with its reason, such as "Q3 report.pdf is over 4 MB."
- Once the list is full, the drop zone goes away.
- In a read-only form, files show as downloads only, and an empty list reads "No attachments".

## The app decides

- Which types and which size each drop zone accepts.
- How many files a form takes.
- Whether a form is read-only.

## Choosing a part

| Part | Fits |
|---|---|
| Drop zone | The app reads the file itself, such as an import, "CSV or XLSX, up to 5,000 rows." |
| Files on a form | Attachments, or an image such as a logo, saved with a record. A logo is a list limited to one file that takes images only. |

## Rules

### 1. Say what the drop zone accepts

State the types and the size under the zone. People then pick the right file the first time.

- **Do:** Write "CSV or XLSX, up to 5,000 rows." under an import's drop zone.
- **Don't:** Leave only "Drop files here". People then find the limits by failing.

### 4. Hold the save while a file uploads

A form cannot be saved while any file is uploading. The record would save without a file that is still on its way.

- **Do:** Disable Save until every file has finished uploading.
- **Don't:** Let Save send the form while a file shows "Uploading".

## Composition

- Use [`FileDrop`](../components/file-drop.md) when the app reads the file itself. Its `hint` says what it accepts.
- Use [`FilePicker`](../components/file-picker.md) for files on a form. One image, such as a logo, is `max={1}` with `accept="image/*"`.
- Hold the save while `isUploading(files)`. Send `storedIds(files)` with the form's other fields, and delete `stagedIds(files)` when the form closes unsaved. See [Forms in Sheets](forms-in-sheets.md) for the form.
- Write sizes with `fileSize` and refusals with `fileRefusal`, so the server says the same words. See [Errors and Validation](../foundations/errors-and-validation.md) for the words of an error.
- The app saves an image as it was picked. An app that needs a fixed size resizes the image in its own `upload`.
