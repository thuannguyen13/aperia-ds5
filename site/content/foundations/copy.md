# Copy

Screen text follows Aperia's UI Style Guide, so users meet one clear, consistent voice across every product.

## Principles

- **Text is clear, accurate, and concise.** Users understand a screen on the first read and can act on it.
- **The app never speaks as a person.** No "I", "we", "please", or "thank you", so an instruction reads as an instruction, not a request.
- **Each kind of value has one format.** Dates, times, phone numbers, and addresses are written the same way everywhere, so users never translate between screens.

## The app decides

- The app's glossary and its recorded copy decisions, such as a list of its terms and the wording of its screens.
- Which name each record takes, such as "Prospects".
- Whether a chat keeps its persona's voice. The screen text around the chat follows these rules.
- Whether a screen departs from these rules, which it does only for a business reason the app has recorded.

## Rules

### Name things in Title Case and say things in sentence case

The elements in each case are listed under Case and titles below. Case alone then tells users a name from a message.

- **Do:** Write a heading in Title Case and a description in sentence case, such as "Recent Activity" and "No tasks assigned to you."
- **Don't:** Write a heading in sentence case or a description in Title Case, such as "Recent activity" and "No Tasks Assigned To You."

### Name the action

Label a button with its action and the record it acts on, so users know what happens before they click.

- **Do:** Label a button with a verb and its object, such as "Add Member", "Delete Note", or "Change to Demo".
- **Don't:** Label a button with a word that names no action, such as "Submit", "OK", "Continue", or "Manage", or end it with an ellipsis.

### Ask with the action's name

Name the action in a confirmation's title and on its button, so users know what they agree to. See [Message Templates](copy-templates.md) for the words of each confirmation.

- **Do:** Name the action in the title and on its button, such as "Confirm Delete Project" with Cancel and "Delete".
- **Don't:** Ask a question that names no action, such as "Are you sure?" with OK, or with Yes and No.

### Say only what users need

Never say where data is saved, what it counts toward, what the app does next, or why a rule exists, unless users must act on it. Cut any sentence users would not miss.

- **Do:** State only the result, such as "Changes saved."
- **Don't:** Add what the app does next, such as "Great! Your changes have been saved and will appear in your weekly report."

### Use the same words as the app's other screens

Use the wording a similar screen already uses for the same action, state, or message. Give one thing one name, taken from the app's glossary, so users never wonder whether two names mean two things. Before you add a new word, agree on it with the team and add it to the glossary.

- **Do:** Label a new list's button "Add Contact" when the app's other lists say "Add Prospect" and "Add Task".
- **Don't:** Call one record a merchant account, a merchant record, and a merchant profile.

### Keep business and legal terms as written

Business, product, legal, compliance, and technical terms keep the exact words the business uses, and legal text is quoted as written. Users who know the terms then recognize them.

- **Do:** Ask when a term is unclear.
- **Don't:** Swap a term for one that sounds better.

### Remove internal labels

Remove words only the team uses, such as a release phase or a mark on sample data, from every place users can see. They mean nothing to users and make the product look unfinished.

- **Do:** Leave out a feature that is not built yet, rather than label it.
- **Don't:** Show "MVP", "Not in MVP", "Phase 2", "Demo Data", or "Mock" where users can see it.

## Reference

These tables follow Aperia's User Interface Style Guide V4.3. They cover every text users see, such as titles, labels, buttons, hints, errors, and tooltips. They also cover how dates, times, amounts, and other values are written. See [Message Templates](copy-templates.md) for the wording of each message.

### By element

Examples such as "Prospects" stand for any app's records.

| Element | Write | Not |
|---|---|---|
| Page title | What the page holds, such as "Prospects" or "Settings", or the task as a verb and its object, such as "Add Prospect" | "Your Prospect Workspace", "Your Command Center", "New Prospect", "Adding a Prospect", "Report Generation" |
| Section heading | A short noun, such as "Recent Activity" | "Stay on Top of Things" |
| Table heading | A short noun, such as "Line Items". Abbreviations, "&", "%", and "/" only when space is short. | "Line items." |
| Button or menu item | A specific verb, usually with its object, such as "Add Member" or "Delete Note" | "Submit" (for a save), "Continue", "Manage", "Proceed", "Get Started", "Take Action", "OK", "New", "Add New" |
| Form button | The title again when it adds, such as "Add Contact" in Add Contact, or "Save Changes" when it edits. It keeps that label while it works. | "Submit", "Saving…" |
| Destructive action | The precise verb, such as Delete, Remove, Revoke, or Archive | "Confirm", "Continue" |
| Link | Where it goes or what it does, such as "View All Activity" | "Click Here", "Read More" |
| Label | The field's name, such as "Stage" or "Reason for Change". An optional field ends with "(Optional)". A field that users must fill has no mark. | "Please enter the start date", "Start Date*" |
| Placeholder | An example or a format, such as "name@example.com" | The label again, "Enter your name here", "…" |
| Hint (helper text) | An instruction, only when the field needs it | A repeat of the label |
| Empty state | See [Empty States](empty-states.md) | "No data" |
| Error | What happened and how to fix it, such as "File must be smaller than 10 MB." See [Errors and Validation](errors-and-validation.md). | "Something went wrong." |
| Validation | What must change, beside the field, such as "Enter a valid email address." or "Pick a stage." | "Invalid input." |
| Toast | The result, such as "Changes saved." or "Note added." | "Great! Your changes have been saved successfully!" |
| Confirmation | "Confirm Delete Project" / "This permanently deletes the project and its files." / Cancel · **Delete** | "Are you sure?" / OK |
| Status | The state, such as "Draft", "Active", "In Progress", or "Done" | "Currently Active", "Successfully Completed" |
| Tooltip | Only when the screen needs explaining. An action's name is in Title Case, such as "Edit Task" or "More Actions". A reason is a sentence, such as "This item is in use and cannot be deleted." | "Click here to edit", "Edit task", a repeat of the label |

### Words and phrasings that confuse users

Each phrasing in this table confuses users. The last column gives the wording to use in its place.

| Do not write | Why it confuses | Write instead |
|---|---|---|
| MVP, Not in MVP, Phase, Demo Data, Mock | Internal labels mean nothing to the person using the app | Nothing. Remove them. |
| Manage, Continue, Proceed, Get Started, Take Action | Does not say what will happen | The verb and its object, such as "Add Contact" |
| Submit, for an ordinary save | Suggests it goes on to be checked or approved | "Save", "Save Changes" |
| OK, Yes, No, Confirm on a confirmation's button | Does not name the action | The action, such as "Delete Note" |
| Are you sure? | Does not say what changes | "Confirm Delete Note" and the consequence |
| Click \<Action\> to continue. | Repeats the button | Nothing |
| New, Add New | Add is the one verb for a new record | "Add Opportunity" |
| Click Here, Read More | Does not say where it goes | "View All Activity" |
| Something went wrong. Invalid input. | Names neither the cause nor the fix | "Enter a valid email address." |
| Wrong, bad, invalid, illegal, unacceptable | Blames the person | The rule, such as "Merchant IDs only include letters and numbers." |
| A table or column name in a message | Not a word users know | The record as users name it, such as "Note" |
| Three names for one thing (merchant account, merchant record, merchant profile) | Users think they are different things | One name, from the app's glossary |
| Please, thank you | Makes the action sound optional | "Enter…", "Review…" |
| We, I, me, for the app | The app is not a person | "The application will be available soon." |
| "Let's get started", Unlock, Seamlessly, "You're all set!", Great!, Successfully | Marketing words between users and the result | The result, such as "Changes saved." |
| Has been ("The credit line has been increased.") | Longer than the result | "Credit line increased." |
| Saving…, Loading…, Uploading… | Progress shows in the spinner, not the label | The button's own label, with a spinner |
| Move, for a change of state | Sounds like moving rows or cards | "Change to Demo" |
| Change, update, modify on an action | Edit is the one verb for changing fields | "Edit" |
| Look up, lookup | Search is the one word | "Search" |
| Currently Active, Successfully Completed | Extra words around the state | "Active", "Completed" |
| Below, page, window, modal, panel, pane, area | Does not name the part | The part's heading, such as "the Manage Assignments section" |
| Merchant(s) | The plural already covers one or more | "Merchants" |
| BIN number, PIN number, ATM machine | Repeats the acronym | "BIN", "PIN", "ATM" |
| Sign In, Sign Out, Log Off | Aperia apps use one pair of words for signing in and out | "Log In", "Log Out" |
| -, N/A, None, or 0 for a missing value | 0 is a value. The dash is the one sign for nothing. | The mark for a missing value on [Empty States](empty-states.md) |
| Your Prospect Workspace, Stay on Top of Things | A slogan instead of a name | "Prospects", "Recent Activity" |
| Permission or role names, "Ask an admin" in a no-access message | Users cannot act on them | "You do not have access to \<action\>." |

### Voice

- Use plain, concrete words for the actual object, action, or state. Choose clarity over cleverness.
- Write instructions to the person, in the active voice, in the imperative or present tense. Write "Search by name or phone number.", not "Search can be by name or phone number." Labels have no person, voice, or tense.
- Write a finished action in the past tense, without "has been", as in "Credit line increased."
- Write out every contraction in screen text, titles and buttons included, as in "cannot", "is not", and "You are". Write "Failed to Load", never "Didn't Load" or "Couldn't Load".
- Leave out "please" and "thank you", because they make the action sound optional.
- Use no capitals for emphasis.
- Never call the app "I", "me", or "we", except in a chat that keeps its persona's voice. Write "The application will be available soon."
- Never call what someone typed wrong, bad, invalid, or illegal. State the rule or the fix instead.
- Leave out marketing and chatbot phrases, such as "Let's get started", "Unlock powerful insights", "Seamlessly manage…", "You're all set!", "Great!", and "successfully".
- Never repeat a button's label in an instruction, such as "Click Save to continue."

### Case and titles

- Use Title Case for titles, headings, tabs, table headings, labels, buttons, and a tooltip that names an action, such as "More Actions". Title Case capitalizes every word except articles, conjunctions, and prepositions.
- These elements end with no punctuation. They use "and", never "&", except in a table heading when space is short.
- Use sentence case for sentences, descriptions, values, toasts, and a tooltip that is a sentence, such as a reason.
- Give every page and window a title that says what it is for. A task title is a present-tense verb and its object, such as "Add User", "Generate Report", or "Associate Transactions to Case". It is never an "-ing" or noun form, such as "Selecting an Option" or "Report Generation".
- A page for many tasks is named for its content, such as "Account Details".

### Action words

Each action has one word.

| Word | Use it for | Not |
|---|---|---|
| Add | A new record of a kind the app has, such as "Add User" or "Add Opportunity" | "New User", "Add New" |
| Create | A title for something custom that does not exist yet, such as a custom report | A new record of an existing kind |
| Edit | Changing a record's fields, in instructions, titles, and actions | Change, update, or modify in actions or instructions (they may appear in titles) |
| Save | Writing data, and nothing more | |
| Submit | Data that is checked, analyzed, or approved before it is final | An ordinary save |
| Change | A change of state, such as "Change to Demo" or "Reason for Change" | Move |
| Move | Physically moving rows or cards | A change of state |
| Copy | Text, a value, or a group of values, such as an address | |
| Clone | A new record with all of another record's data | |
| Cancel | The way out of a dialog that stops an operation | Close |
| Close | The way out of a dialog that only informs, such as an import's results | Cancel, which has nothing to cancel there |
| Search | Finding things | Look up, lookup |
| Log In (the button), Login (its page), Log Out | Signing in and out. An app that signs in through Microsoft writes "Log In with Microsoft" on the button. | Sign In, Sign Out, Log Off, "Login" on a button |
| Custom | Defined by an admin for others, such as a custom role | |
| User-defined | Made by a person for their own later use, such as a saved filter | |
| Opt in / opt-in | The verb and the adjective, as in "Opt in to notifications" and "Opt-in period" | |
| Opt out / opt-out | The verb and the adjective, as in "Opt out of notifications" and "Notification Opt-Out" | |
| 24-hour / 24 hours | The modifier and the length of time, as in "24-hour override period" and "Cancel within 24 hours." | |

Delete, Remove, and Revoke stay the words for an action that takes something away. Its color follows the destructive-color rule on [Confirmations and Delete](../patterns/confirmations-and-delete.md), not the word, so Remove Tag is plain.

### Dates, times, and values

| Value | Write | Not |
|---|---|---|
| Date | MM/DD/YYYY, such as 09/22/2026. MM/DD/YY only when space is short. MM/DD when the year does not matter. Month and year without the day. | 9/22/26, Sep 22 |
| Date in words | A four-digit year, such as "January 2020", "January 9, 2020", or "Thursday, January 9, 2020" | "9th Jan" |
| Time | 12-hour, with a space before AM or PM and before the zone, and no parentheses, such as 02:40 PM CST (CDT in summer). With seconds, 02:40:32 PM CST. | 2:40pm, 14:40, (CST) |
| Date and time | Joined by a space, such as 11/03/2026 02:05 PM CST | |
| Range | An en dash with no spaces, such as 01/05/2026–01/09/2026, A–C, 10–20, or January–March. After "from" or "between", use "to". | 01/05/2026 - 01/09/2026 |
| How long ago | "3d ago" | |
| Who added and last changed a record | Two properties, Created and Updated, last in the record's details, Created first. Each holds the date and time, then the person, such as 11/03/2026 02:05 PM CST · Dana Whitfield. With no person, as for an import, the date and time alone. A table column is Updated. | Created By, Created On, Created Date, Updated At, Last Updated, Modified By |
| Money, a negative number, a percentage, a count, a hidden amount | See [Money and Numbers](money-and-numbers.md) | |
| Missing value, empty optional pick | See [Empty States](empty-states.md) | |
| File size | A space, such as 2 MB | 2MB |
| US phone | (214) 555-0100, always with the area code, kept on one line | 214.555.0100 |
| International phone | E.164. A number an API sends without a country shows as received. | |
| Address (US, Canada) | Line 1 holds the street, or a PO Box for mail only, never both. Lines 2–4 hold a suite, building, or mail stop and sit above the street line. Then City, the two-letter State/Province, ZIP Code (XXXXX or XXXXX-XXXX) or postal code (AXA XAX), and Country in full. On one line, "Suite 600, 14975 Quorum Drive, Dallas, TX 75254". | |

### Abbreviations

Abbreviate only when space forces it, usually in table headings or a crowded form. Use only the abbreviations in this table.

| Word | Write | Never |
|---|---|---|
| a.m., p.m. | AM, PM (time stamps and column headings) | |
| Account | Acct | Act, Acc |
| Address | Addr | |
| Amount | Amt | Amt. |
| Checking account | CHK | |
| Company | Co | Comp, Co. |
| Corporation | Corp | |
| Count | Ct | |
| Credit card | CC | CRD |
| Department | Dept | |
| Merchant(s) | Merch | |
| Number(s) | # | No., Num, #s |
| Percentage | % | |
| Program(s) | Prgm | Prog, Pgm |
| Savings account | Savings Acct | |
| Social Security Number | SSN | |
| Total | Ttl | Tot |
| Transaction(s) | Trans | Trans. |

Never follow an acronym with a word it already holds. Write BIN, PIN, and ATM, not BIN number, PIN number, or ATM machine.

### Spelling

Use US English everywhere, as in color, gray, behavior, center, organize, canceled, and labeled. Spell the words in this table as shown.

| Write | Note |
|---|---|
| ad hoc | |
| backend | |
| cannot | |
| checkbox | |
| double-click | The verb |
| drag-and-drop | |
| dropdown | |
| follow up | The verb |
| follow-up | The adjective |
| hover | |
| log in | The verb |
| login | The noun |
| OK | Only on an OK button. Otherwise write okay. |
| popover | |
| pop-up | |
| read-only | |
| right-click | The verb |
| scrollbar | |
| standalone | |
| submenu | |
| system-defined | Not pre-defined |
| textbox | |
| tooltip | |
| ZIP Code | |

Write company and product names exactly as their owner writes them, including spacing and characters. Never abbreviate them without approval. Join "Sub" to its word, as in Subtotal and Subsection.

### Punctuation

| Mark | Rule |
|---|---|
| Comma | Always use the serial comma, as in "Visa, MasterCard, and American Express". Use no comma before a name's suffix, as in "John Smith Jr." and "John Smith III". |
| Full stop | A complete sentence ends with one, an imperative included, as in "Answer the following questions." A title or heading never ends with one. |
| Colon | A colon introduces a list or steps, with no space before it. It never ends a heading. A ratio has no spaces, as in 1:3. |
| Exclamation mark | Never use one. Write "Enter the correct password.", not "Password incorrect!" |
| Ampersand (&) | Use it only in table headings to save space, with a space on each side. Never use it in screen text, titles, or headings. Q&A and R&D take no spaces. In a name, write it as its owner does. |
| Slash (/) | Use it for "and", "or", or "per" only where space is short, as in table headings, with no spaces, as in "Over/Under" and "$800/month". Never use it in place of a comma. |
| Hyphen (-) | Use it in compound words (twenty-one, one-third, mid-August), after all-, self-, and ex- (former), in a prefix before a proper noun, and in number groups (999-99-9999), with no spaces. Say "hyphen", not "dash". |
| En dash (–) | Use it for a range or a connection, with no spaces, as in A–C, 10–20, and New York–Boston flight. |
| Em dash (—) | Use it for an empty value, as distinct from 0, with no spaces. |
| Ellipsis (…) | Use the one character, not three full stops, and only for cut-off text. Never use it on a button or menu item that opens something, in a placeholder, or in a progress label ("Saving…", "Loading…"). |
| Parentheses and quotation marks | Always use them in pairs, with a space outside and none inside. A full stop goes inside only when it closes a full sentence. Use single quotes only inside double ones. Use ″ and ′ only for inches and feet. |
| Angle brackets | Use them to mark a field in a template, with no inner spaces, as in \<Client_Name\>, never [Client_Name]. |

### Lists, order, and plurals

- Introduce a list with a heading, a sentence ending in a full stop, or a fragment ending in a colon.
- Start each item with a capital. End an item with a full stop only when every item is a sentence.
- Use bullets for unordered items, in alphabetical order unless another order helps. Use numbers for steps.
- Alphabetize letter by letter, with numerals first in numeric order. In several columns, run from top to bottom, then continue in the next column to the right.
- Write the plural when a count may be one or more, such as "Merchants", never "Merchant(s)". Match a known count, such as "1 cardholder found" and "12 cardholders found".

### Tables

Text in a table aligns left, and numbers align right. See [Money and Numbers](money-and-numbers.md). A column heading gets a tooltip only when it needs explaining. The tooltip describes the column without abbreviations or symbols, and it never repeats the heading.

### Pointing at the screen

Name a part of the screen by its heading, and add "section" only when needed. Write the heading in initial capitals even if it shows in all capitals, with the abbreviations the heading uses, as in "the Manage Assignments section". Never refer to a part of the screen as "below", "page", "window", "modal", "panel", "pane", or "area".

### Links

A link in running text uses the Link color with an underline, and no other text uses that pair. A Link button uses the Link color and shows its underline only under the pointer. See [Button](../components/button.md) for the Link button.

On a record's page, phone numbers, emails, and websites link to call, email, or open, in the Link color, and they underline only on hover. A table shows them as plain text. See [Table](../components/table.md).

### Changing copy

A copy change changes words only. It does not change the layout, data, flows, permissions, behavior, or visual design. Make a copy change only when the new words follow a rule on this page that the old words break. A screen that disagrees with these rules and has no recorded reason is brought back in line.

## Composition

- Format with `aperia-ds5/format`. It has `formatDate` (09/22/2026), `formatMoment` (with time and zone), `dayRangeLabel`, `formatRelativeTime` ("3d ago"), `recordEvent` (a record's Created or Updated value), `formatCurrency`, `HIDDEN_MONEY`, `formatPercent`, `formatCount`, and `formatList`. Never format a date or an amount by hand.
- A record's Created and Updated values come from `recordEvent(moment, by)`. An event of the app's own business, such as a case opened in another system, keeps its own name, such as Opened, as a property of its own.
- `formatRelativeTime()` counts from the moment it is called. Pass it `now`, the time the page already read, so a page rendered on the server and in the browser shows the same words.
- Build the empty value and the "No [field]" text in the app from [Empty States](empty-states.md), and the hidden value from [Money and Numbers](money-and-numbers.md).
- Write every error by the error rules on [Errors and Validation](errors-and-validation.md), which own the words of each error and where it shows.
