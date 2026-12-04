import { Button, Card, CardAction, CardContent, CardHeader, CardTitle } from "aperia-ds5"
import { DoDont } from "../blocks"

// The App Shell page's rule pairs, keyed to their headings. The records stand in for the app's own.

const ITEMS = ["Northwind Payments", "Contoso Bank", "Fabrikam Card Services"]

function Items() {
  return (
    <ul className="flex flex-col divide-y text-sm">
      {ITEMS.map((item) => (
        <li key={item} className="py-2">
          {item}
        </li>
      ))}
    </ul>
  )
}

export const appShellRules = {
  "Give no action a row alone": (
    <DoDont
      good={
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Contacts</CardTitle>
            <CardAction>
              <Button variant="outline">Add Contact</Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <Items />
          </CardContent>
        </Card>
      }
      goodNote="Add Contact ends the card's title row, the head of the list it adds to."
      bad={
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Contacts</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <div className="flex justify-end">
              <Button variant="outline">Add Contact</Button>
            </div>
            <Items />
          </CardContent>
        </Card>
      }
      badNote="Add Contact sits on a row of its own, which pushes the list down."
    />
  ),
}
