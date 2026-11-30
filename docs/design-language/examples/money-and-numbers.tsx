import { useState } from "react"
import {
  MoneyField,
  MoneyInput,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "aperia-ds5"
import { money, percent, plural } from "aperia-ds5/format"
import { DoDont, LiveOptions } from "../blocks"
import { HiddenValue, MoneyValue } from "../recipes"

// Live Do / Don't pairs for the Money and Numbers page, keyed by the rule's heading.

const ROWS = [
  { name: "Harbor Payments", value: 48500 },
  { name: "First National", value: 1840000 },
]

// Each money field holds its own amount, as an app's form state would.
function Amount({ field }: { field?: boolean }) {
  const [value, setValue] = useState("48000")
  return (
    <div className="w-56">
      {field ? (
        <MoneyField
          id="options-reserve-cap"
          label="Reserve Cap"
          value={value}
          onChange={setValue}
        />
      ) : (
        <MoneyInput aria-label="Rate" value={value} onChange={setValue} />
      )}
    </div>
  )
}

export const moneyAndNumbersExamples = {
  Formats: (
    <LiveOptions
      items={{
        "Money field": (
          <div className="w-40">
            <MoneyInput
              aria-label="Annual Volume"
              value="1234567"
              onChange={() => {}}
            />
          </div>
        ),
        "Money as text": (
          <span className="flex gap-4 text-sm">
            <MoneyValue value={1840000} />
            <MoneyValue value={12.5} />
          </span>
        ),
        "Hidden amount": <HiddenValue />,
        Percentage: <span className="text-sm">{percent(42, 100)}</span>,
        Count: (
          <span className="flex gap-4 text-sm">
            <span>{plural(1, "prospect", "prospects")}</span>
            <span>{plural(3, "prospect", "prospects")}</span>
          </span>
        ),
        "Another negative number": (
          <span className="text-sm text-destructive tabular-nums">-12</span>
        ),
      }}
    />
  ),
  "Money fields": (
    <LiveOptions
      items={{ MoneyField: <Amount field />, MoneyInput: <Amount /> }}
    />
  ),
  "Line up the digits of numbers": (
    <DoDont
      stack
      good={
        <div className="w-72">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Merchant</TableHead>
                <TableHead className="text-right">Volume</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ROWS.map((row) => (
                <TableRow key={row.name}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell className="text-right">
                    <MoneyValue value={row.value} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      }
      bad={
        <div className="w-72">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Merchant</TableHead>
                <TableHead>Volume</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ROWS.map((row) => (
                <TableRow key={row.name}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{money(row.value)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      }
    />
  ),
  "Write a negative amount in parentheses": (
    <DoDont
      good={
        <span className="text-sm">
          Balance: <MoneyValue value={-125.5} />
        </span>
      }
      bad={
        <span className="text-sm">
          Balance:{" "}
          <span className="text-destructive tabular-nums">-$125.50</span>
        </span>
      }
    />
  ),
}
