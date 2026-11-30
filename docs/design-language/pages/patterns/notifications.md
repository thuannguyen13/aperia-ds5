# Notifications

Notifications keep users up to date on changes to their records and take them straight to the record that changed.

## When to use

Use notifications when all of these hold:
- The change happened while users were elsewhere, or someone else made it.
- The change is to a record that users own or follow.
- Users can act on it by opening that record.

It fits a new note, an assignment, a changed stage, and an overdue task.

## When not to use

- For a message about the page users are on, such as a closed record or a service that is down, use an [Alert](../components/alert.md). An alert stays on the page while the situation lasts, and a notification is kept in a list.
- For the result of what users just did, such as "Note added.", use a [Toast](../components/sonner.md). A notification reports a change someone else made, and a result confirms the person's own action.
- For everything that happened to one record, use a list of [Items](../components/item.md) in a card on the record's page. Notifications list only the changes that reach the person.

## Principles

- **A notification leads to its record.** Opening one marks it read and takes users to the record that changed, so they act on a change in one step.
- **Each notification says who changed what, and when.** A picture of the person who made the change, or a bell for a notice from the app, a sentence, and how long ago, so users can judge it at a glance.
- **What is new stands out.** An unread notification has a dot, and the Unread tab shows the count, so users see what is new without opening each one.

## The app decides

- Which events send a notification.
- The sentence of each event.
- Which record each notification opens.
- Which channels the settings have.
- How new notifications reach the app, such as by checking at an interval.

## Rules

### Open the record from the whole notification

Make the whole notification one link to its record. A link on the sentence alone leaves the picture and the time as dead targets.

- **Do:** Make the picture, the sentence, and the time part of one link.
- **Don't:** Put a separate link or button inside the notification to reach the record.

## Composition

- The entry opens a panel beside it. Its header row holds the Unread tab with its count, the All tab, then Mark All as Read and Notification Settings. Opening a notification closes the panel.
- A new notification also appears as a toast with the same picture and sentence, which opens its record.
- [`SidebarNotifications`](../components/sidebar.md) is the entry, in a `SidebarMenuItem`, inside the app's [`PopoverTrigger`](../components/popover.md). It shows the unread count and moves it to the icon's corner on the rail. It sits after Search, or after the page it follows, such as To Do. At the end of a top bar the app builds the entry.
- The panel is a `PopoverContent` at `max-w-popover-lg` on the entry's right side, and takes focus as it opens, so the first tab shows no focus ring after a click. Its header holds [`Tabs`](../components/tabs.md), a ghost Mark All as Read, and an icon button named Notification Settings. See the Icon Button example on [Button](../components/button.md).
- Each notification is a link made from an [`Item`](../components/item.md), with an [`Avatar`](../components/avatar.md), the sentence, and the time under it. The sentence is muted, with the person and the record in medium weight. See [Typography](../foundations/typography.md). The unread dot is named "Unread" for a screen reader.
- An empty tab is an [`Empty`](../components/empty.md) with a bell and the words "No Unread Notifications" or "No Notifications". Mark All as Read is disabled while nothing is unread.
- A new notification calls `toastNotification`, which sends it through the app's one [`Toaster`](../components/sonner.md). The Toast page has the stack of three, the "more new notifications" toast, and how long a toast stays.
- Notification Settings opens from the panel and from the account menu. It is a sheet with a [`Table`](../components/table.md) of switches, one row for each event and one column for each channel. See [Forms in Sheets](forms-in-sheets.md).
