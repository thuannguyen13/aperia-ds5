import { ArrowDownIcon, ArrowUpIcon, GripVerticalIcon } from "lucide-react"
import {
  Button,
  Combobox,
  ComboboxInput,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
  MoneyInput,
} from "aperia-ds5"
import { HiddenValue, StatTile } from "../recipes"
import { DoDont } from "../blocks"

// Live Do / Don't pairs for the Patterns pages on forms, actions and values, keyed by the rule's heading.

const narrow = "w-full max-w-60"

function Labeled({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <Field className={narrow}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children}
    </Field>
  )
}

export const disabledExamples = {
  "Put a field's reason under it": (
    <DoDont
      good={
        <Labeled id="do-contact" label="Contact">
          <Combobox items={[]} disabled>
            <ComboboxInput
              id="do-contact"
              placeholder="Pick a contact"
              disabled
              aria-describedby="do-contact-reason"
              className="w-full"
            />
          </Combobox>
          <FieldDescription id="do-contact-reason">
            Pick a prospect first.
          </FieldDescription>
        </Labeled>
      }
      bad={
        <Labeled id="dont-contact" label="Contact">
          <Input
            id="dont-contact"
            disabled
            placeholder="Pick a prospect first"
          />
        </Labeled>
      }
      badNote="the reason in the placeholder"
    />
  ),
}

export const moneyExamples = {
  "Write amounts in full": (
    <DoDont
      good={<StatTile label="Won This Quarter" value="$1,840,000" />}
      bad={<StatTile label="Won This Quarter" value="$1.8M" />}
      badNote="shortened"
    />
  ),
  "Use the money field for money": (
    <DoDont
      good={
        <Labeled id="do-volume" label="Monthly Volume">
          <MoneyInput id="do-volume" value="1250000" onChange={() => {}} />
        </Labeled>
      }
      goodNote="$ and commas shown, digits saved"
      bad={
        <Labeled id="dont-volume" label="Monthly Volume">
          <Input id="dont-volume" type="number" defaultValue={1250000} />
        </Labeled>
      }
      badNote="a number field: no $, no commas"
    />
  ),
  "Hide an amount with its shape": (
    <DoDont
      good={
        <span className="text-sm">
          Monthly Volume: <HiddenValue />
        </span>
      }
      bad={
        <span className="text-sm">
          Monthly Volume: <span className="text-muted-foreground">Hidden</span>
        </span>
      }
    />
  ),
}

const STAGES = ["Discovery", "Demo", "Proposal"]

export const reorderExamples = {
  "Give every row one grip and no other way to move": (
    <DoDont
      good={
        <ul className={`${narrow} flex flex-col`}>
          {STAGES.map((stage) => (
            <li key={stage} className="flex h-9 items-center gap-2 border-b">
              <GripVerticalIcon className="size-4 text-muted-foreground" />
              {stage}
            </li>
          ))}
        </ul>
      }
      goodNote="see the live list above"
      bad={
        <ul className={`${narrow} flex flex-col`}>
          {STAGES.map((stage) => (
            <li key={stage} className="flex h-9 items-center gap-1 border-b">
              <span className="flex-1">{stage}</span>
              <Button variant="ghost" size="icon-xs" aria-label="Move Up">
                <ArrowUpIcon />
              </Button>
              <Button variant="ghost" size="icon-xs" aria-label="Move Down">
                <ArrowDownIcon />
              </Button>
            </li>
          ))}
        </ul>
      }
      badNote="Move Up / Move Down buttons"
    />
  ),
}
