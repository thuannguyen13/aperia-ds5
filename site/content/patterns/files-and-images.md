# Files and Images

Files and images let users attach files to a record and set its logo or picture, by dropping or choosing them.

## Principles

- **Users see every file they added.** Each file stays in the list with its name and size, and a refused one stays with its reason, so nothing disappears without a word.

## Behavior

- A drop zone is a box with an upload icon that takes a dropped file, or opens the file chooser when selected.
- Files on a form are listed above the drop zone. Each shows an icon or a thumbnail, its name, and its size. It downloads when selected, and a trash button takes it off.
- Each file uploads as soon as it is picked, one at a time, with "Uploading" under its name. A file cannot be taken off while it uploads. See [Saving and Feedback](../foundations/saving-and-feedback.md) for when a file saves.
- A file is refused before it uploads when it is empty, over the size limit, or past the number allowed. The server may refuse it too. A refused file stays in the list with its reason, such as "Q3 report.pdf is over 4 MB."
- Once the list is full, the drop zone goes away.
- In a read-only form, files show as downloads only, and an empty list reads "No attachments".

## The app decides

- Which types and which size each drop zone accepts.
- How many files a form takes.
- Whether a form is read-only.

## Options

### Drop zone selections

| Prop | What it takes | For |
|---|---|---|
| Left off | The first file dropped or chosen | An import of one file, such as a prospect list |
| `multiple` | Every file dropped or chosen | Several files read together, such as merchant statements |

### Picker layouts

| Prop | What it shows | For |
|---|---|---|
| Left off | Each file on its own line, with its size and a trash button | Attachments in a sheet |
| `inline` | Small chips side by side, wrapping | A place where height is short, such as an email's attachments |

## Choosing a part

| Rule | Example | Why |
|---|---|---|
| Use a drop zone when the app reads the file itself. | An import, "CSV or XLSX, up to 5,000 rows." | Nothing is saved with a record, so no list of files is needed. |
| Use files on a form for attachments, and for an image saved with a record. | Deliverables, a logo | Each file is listed, downloads, and can be taken off. |

## Choosing a drop zone

| Rule | Example | Why |
|---|---|---|
| Use `multiple` when the app reads several files at once. | Merchant statements | Users pick once, and every file comes through together. |
| Leave `multiple` off for every other drop zone. | A prospect import | Its text says "Drop a file here", and only the first file counts. |

## Choosing a picker layout

| Rule | Example | Why |
|---|---|---|
| Use `inline` where height is short. | An email's attachments | Chips share a line, so a few files take one row. |
| Leave `inline` off for every other picker. | Deliverables in a sheet | A line each shows the name, the size, and any refusal in full. |

## Rules

### Say what the drop zone accepts

State the types and the size under the zone. Users then pick the right file the first time.

- **Do:** Write "CSV or XLSX, up to 5,000 rows." under an import's drop zone.
- **Don't:** Leave only "Drop files here". Users then find the limits by failing.

### Hold the save while a file uploads

A form cannot be saved while any file is uploading. The record would save without a file that is still on its way.

- **Do:** Disable Save until every file has finished uploading.
- **Don't:** Let Save send the form while a file shows "Uploading".

## Composition

- Use [`FileDrop`](../components/file-drop.md) when the app reads the file itself. Its `hint` says what it accepts.
- Use [`FilePicker`](../components/file-picker.md) for files on a form. One image, such as a logo, is `max={1}` with `accept="image/*"`. See [Avatar](../components/avatar.md) for how a chosen picture shows.
- Hold the save while `isUploading(files)`. Send `storedIds(files)` with the form's other fields, and delete `stagedIds(files)` when the form closes unsaved. See [Forms in Sheets](forms-in-sheets.md) for the form.
- Write sizes with `fileSize` and refusals with `fileRefusal`, so the server says the same words. See [Errors and Validation](../foundations/errors-and-validation.md) for the words of an error.
- The app saves an image as it was picked. An app that needs a fixed size resizes the image in its own `upload`.
