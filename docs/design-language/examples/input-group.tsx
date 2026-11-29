import { ArrowUpIcon, EyeIcon, PaperclipIcon, SearchIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "aperia-ds5"
import { LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState } from "../states"

const PARTS = [
  <AnatomyPart name="Container">
    The one edge and fill that hold the input and its addons.
  </AnatomyPart>,
  <AnatomyPart name="Addon" optional>
    An icon, text, or a button inside the edge, at the start or the end.
  </AnatomyPart>,
  <AnatomyPart name="Input">The text people type.</AnatomyPart>,
]

const w = "w-52"

export const inputGroupExamples = {
  Alignments: (
    <LiveOptions
      items={{
        "inline-start": (
          <InputGroup className={w}>
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput aria-label="Search" placeholder="Search" />
          </InputGroup>
        ),
        "inline-end": (
          <InputGroup className={w}>
            <InputGroupInput
              aria-label="Rate"
              defaultValue="4.5"
              inputMode="decimal"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>%</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        ),
        "block-start": (
          <InputGroup className={w}>
            <InputGroupAddon align="block-start">
              <InputGroupText>Note</InputGroupText>
            </InputGroupAddon>
            <InputGroupTextarea aria-label="Note" rows={2} />
          </InputGroup>
        ),
        "block-end": (
          <InputGroup className={w}>
            <InputGroupTextarea aria-label="Message" rows={2} />
            <InputGroupAddon align="block-end">
              <InputGroupButton size="sm" variant="outline" className="ml-auto">
                Send
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        ),
      }}
    />
  ),
  "Button sizes": (
    <LiveOptions
      items={{
        xs: (
          <InputGroup className={w}>
            <InputGroupInput aria-label="Code" defaultValue="AB-1042" />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="xs">Copy</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        ),
        "icon-xs": (
          <InputGroup className={w}>
            <InputGroupInput
              aria-label="Key"
              type="password"
              defaultValue="secret-key"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="Show key">
                <EyeIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        ),
        sm: (
          <InputGroup className={w}>
            <InputGroupTextarea aria-label="Message" rows={2} />
            <InputGroupAddon align="block-end">
              <InputGroupButton size="sm" variant="outline">
                Send
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        ),
        "icon-sm": (
          <InputGroup className={w}>
            <InputGroupTextarea aria-label="Message" rows={2} />
            <InputGroupAddon align="block-end">
              <InputGroupButton size="icon-sm" aria-label="Attach file">
                <PaperclipIcon />
              </InputGroupButton>
              <InputGroupButton
                size="icon-sm"
                variant="default"
                aria-label="Send"
                className="ml-auto"
              >
                <ArrowUpIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy zoom={1.8} legend={PARTS}>
      <InputGroup className="w-60" data-anatomy="1" data-anatomy-side="bottom">
        <InputGroupAddon data-anatomy="2" data-anatomy-side="top">
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput
          data-anatomy="3"
          aria-label="Search"
          placeholder="Search"
        />
      </InputGroup>
    </Anatomy>
  ),
  States: (
    <StateTable
      states={["Default", "Focus", "Filled", "Invalid", "Disabled"]}
      rows={[
        {
          cells: [
            <InputGroup className="w-32">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput aria-label="Search" placeholder="Search" />
            </InputGroup>,
            <InputGroup className="w-32">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput
                aria-label="Search"
                placeholder="Search"
                {...forceState("focus")}
              />
            </InputGroup>,
            <InputGroup className="w-32">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput aria-label="Search" defaultValue="Acme" />
            </InputGroup>,
            <InputGroup className="w-32">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput
                aria-label="Search"
                defaultValue="Acme"
                aria-invalid
              />
            </InputGroup>,
            <InputGroup className="w-32">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput
                aria-label="Search"
                defaultValue="Acme"
                disabled
              />
            </InputGroup>,
          ],
        },
      ]}
      caption="Focus and error draw around the whole group."
    />
  ),
}
