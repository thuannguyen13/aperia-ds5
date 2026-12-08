import { Input } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState } from "../states"

/** The input's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Container">
    The box with its border and fill that users type in.
  </AnatomyPart>,
  <AnatomyPart name="Value">
    The text users typed, or the placeholder while the box is empty.
  </AnatomyPart>,
]

const field = "w-52"

export const inputExamples = {
  // Options: each type live in its row.
  Types: (
    <LiveOptions
      items={{
        text: (
          <Input aria-label="Name" placeholder="Jane Doe" className={field} />
        ),
        email: (
          <Input
            aria-label="Email"
            type="email"
            placeholder="name@example.com"
            className={field}
          />
        ),
        tel: (
          <Input
            aria-label="Phone"
            type="tel"
            placeholder="(555) 010-0199"
            className={field}
          />
        ),
        url: (
          <Input
            aria-label="Website"
            type="url"
            placeholder="https://example.com"
            className={field}
          />
        ),
        password: (
          <Input
            aria-label="Password"
            type="password"
            defaultValue="secret-value"
            className={field}
          />
        ),
        search: (
          <Input
            aria-label="Search"
            type="search"
            placeholder="Search"
            className={field}
          />
        ),
        number: (
          <Input
            aria-label="Quantity"
            type="number"
            defaultValue={3}
            className={field}
          />
        ),
        file: <Input aria-label="File" type="file" className={field} />,
      }}
    />
  ),
  Anatomy: (
    <Anatomy zoom={2} legend={PARTS}>
      <div className="relative w-52">
        <Input data-anatomy="1" data-anatomy-side="bottom" aria-label="Name" />
        <span
          data-anatomy="2"
          data-anatomy-side="top"
          className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-sm"
        >
          Jane Doe
        </span>
      </div>
    </Anatomy>
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Empty", "Focused", "Filled", "Invalid", "Disabled"]}
      rows={[
        {
          cells: [
            <Input aria-label="Name" placeholder="Jane Doe" className="w-28" />,
            <Input
              aria-label="Name"
              placeholder="Jane Doe"
              className="w-28"
              {...forceState("focus")}
            />,
            <Input
              aria-label="Name"
              defaultValue="Jane Doe"
              className="w-28"
            />,
            <Input
              aria-label="Name"
              defaultValue="Jane"
              aria-invalid
              className="w-28"
            />,
            <Input
              aria-label="Name"
              defaultValue="Jane Doe"
              disabled
              className="w-28"
            />,
          ],
        },
      ]}
      caption="Focus is drawn by the input's own state styles."
    />
  ),
  "Type digits as text with an input mode": (
    <DoDont
      good={
        <Input
          aria-label="ZIP Code"
          inputMode="numeric"
          defaultValue="02134"
          className="w-40"
        />
      }
      goodNote="text with a number pad: 02134 stays 02134"
      bad={
        <Input
          aria-label="ZIP Code"
          type="number"
          defaultValue={2134}
          className="w-40"
        />
      }
      badNote="number: arrows appear, and the value reads as the number 2134"
    />
  ),
}
