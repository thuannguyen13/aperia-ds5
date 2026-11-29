# Notifications

Notifications tell people about changes to their records, in a panel that opens from the sidebar and in a toast for each new one.

## When to use

- A change to a person's records, such as a new note or a changed stage.

## When not to use

- A message about one page takes an [alert](../components/alert.md).

## Principles

- The Notifications entry shows the unread count, which reads "99+" past 99. On the rail, the count sits on the corner of the bell.
- The panel opens beside the sidebar. Its header row has the Unread tab with its count, the All tab, then Mark All as Read and Notification Settings.
- Each notification shows the picture of the person who made the change, a sentence that says what changed, and how long ago.
- Opening a notification marks it read, closes the panel, and opens its record.
- A new notification also appears as a toast with the same picture and sentence, which opens its record.
- On a phone, the panel sits in the sidebar's panel, which the button at the start of the pane header opens.

## The app decides

- Which events send a notification.
- Which channels the settings have.
- Which record each notification opens.

## Rules

### 1. Open the record from the whole notification

A link on the sentence alone leaves the picture and the time as dead targets.

- **Do:** Make the picture, the sentence, and the time part of one link.
- **Don't:** Put a separate link or button inside the notification to reach the record.

### 2. Mark unread with more than color

An unread notification shows a dot with the text "Unread" for screen readers. People who do not see color still find what is new.

- **Don't:** Show unread only with a tinted background.

## Composition

- [`SidebarNotifications`](../components/sidebar.md) goes in a `SidebarMenuItem` of the sidebar's menu, inside the app's [`PopoverTrigger`](../components/popover.md). It sits after Search, or after the page it follows, such as To Do.
- The panel is a `PopoverContent` at `max-w-popover-lg` that takes focus when it opens, so the first tab shows no focus ring after a click. Its header holds [`Tabs`](../components/tabs.md), a ghost Mark All as Read, and an icon button named Notification Settings. See the Icon Button example on [Button](../components/button.md).
- Each notification is a link made from an [`Item`](../components/item.md), with an [`Avatar`](../components/avatar.md), the sentence, and `RelativeTime` under it. The sentence is muted, with the person and the record in the foreground color.
- An empty tab is an [`Empty`](../components/empty.md) with a bell and the words "No Unread Notifications" or "No Notifications". Mark All as Read is disabled while nothing is unread.
- A new notification calls `toastNotification`, which sends it through the app's one [`Toaster`](../components/sonner.md). See [Saving and Feedback](../foundations/saving-and-feedback.md) for the stack.
- Notification Settings opens from the panel and from the account menu. It is a sheet with a [`Table`](../components/table.md) of switches, with one row for each event and one column for each channel.
