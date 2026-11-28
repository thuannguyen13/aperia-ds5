# Copy

Copy rules make every piece of text in an Aperia app read in one voice and one format, following Aperia's User Interface Style Guide V4.3. They apply to any text people see, and to the way dates, times, amounts, and other values are written.

## Principles

- Screen text speaks in one plain voice, to the person, with no marketing words.
- Dates, times, phone numbers, and addresses are written one way on every screen, such as 09/22/2026 and 02:40 PM CST.
- Text is in US English, with the serial comma.

## The app decides

- The app's glossary and its recorded copy decisions, such as `docs/glossary.md`, `docs/screens.md`, or a project-level `ui-copy` skill.
- Which name each record takes, such as "Prospects".
- Whether an app built as a conversational assistant keeps its persona's voice in the chat. The screen text around the chat follows these rules.
- Whether a screen departs from these rules, which it does only for a business reason the app has recorded.

## Rules

### 1. Name things in Title Case and say things in sentence case

Names stand apart from messages when titles and names use Title Case and sentences use sentence case.

- **Do:** Write "Recent Activity" and "Add Member" as names, and "No tasks assigned to you." as a sentence.
- **Don't:** Write "Recent activity" as a heading, or "No Tasks Assigned To You." as a description.

### 2. Name the action

Label a button with its action and the record it acts on, so people know what happens before they click.

- **Do:** Write "Add Member", "Delete Note", or "Change to Demo".
- **Don't:** Label a button "Submit", "OK", "Continue", or "Manage", or end it with an ellipsis.

### 3. Say what happened and what to do

Write an error as the rule or the fix, beside its field, and never tell people they did something wrong. See [Errors and Validation](errors-and-validation.md) for the words of every error.

- **Do:** Put "File must be smaller than 10 MB." beside the file field.
- **Don't:** Write "Something went wrong." with no cause and no fix.

### 4. Ask with the action's name

Name the action in a confirmation's title and on its button, so people know what they agree to. See [Message Templates](copy-templates.md) for the words of each confirmation.

- **Do:** Ask "Delete Project?", add a line on what it deletes, then offer Cancel and "Delete Project".
- **Don't:** Ask "Are you sure?" with OK, or with Yes and No.

### 5. Say only what people need

Never say where data is saved, what it counts toward, what the app does next, or why a rule exists, unless people must act on it. Cut any sentence people would not miss.

- **Do:** Write "Changes saved."
- **Don't:** Write "Great! Your changes have been saved and will appear in your weekly report." The second half says what the app does next.

### 7. Use the same words as the app's other screens

Use the wording a similar screen already uses for the same action, state, or message. Give one thing one name, taken from the app's glossary, so no one wonders whether two names are two things. A new word is agreed with the team and added to the glossary.

- **Do:** Write "Add Contact" on a new list when the app's other lists say "Add".
- **Don't:** Call one record a merchant account, a merchant record, and a merchant profile.

### 8. Keep business and legal terms as written

Business, product, legal, compliance, and technical terms keep the exact words the business uses, and legal text is quoted as written. People who know the terms then recognize them.

- **Do:** Ask when a term is unclear.
- **Don't:** Swap a term for one that sounds better.

### 9. Hide internal labels

Show no internal label, so people see only the product.

- **Do:** Leave out what is not built yet, and show demo sample data unmarked.
- **Don't:** Show "MVP", "Not in MVP", "Phase 2", "Demo Data", or "Mock" where a user can see it.

## Reference

See [Message Templates](copy-templates.md) for the wording of each message.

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
| Label | The field's name, such as "Stage" or "Reason for Change". An optional field ends with "(Optional)". A field that people must fill has no mark. | "Please enter the start date", "Start Date*" |
| Placeholder | An example or a format, such as "name@example.com" | The label again, "Enter your name here", "…" |
| Hint (helper text) | An instruction, only when the field needs it | A repeat of the label |
| Empty state | See [Empty States](empty-states.md) | "No data" |
| Error | What happened and how to fix it, such as "File must be smaller than 10 MB." See [Errors and Validation](errors-and-validation.md). | "Something went wrong." |
| Validation | What must change, beside the field, such as "Enter a valid email address." or "Pick a stage." | "Invalid input." |
| Toast | The result, such as "Changes saved." or "Note added." | "Great! Your changes have been saved successfully!" |
| Confirmation | "Delete Project?" / "This permanently deletes the project and its files." / Cancel · **Delete Project** | "Are you sure?" / OK |
| Status | The state, such as "Draft", "Active", "In Progress", or "Done" | "Currently Active", "Successfully Completed" |
| Tooltip | Only when the screen needs explaining. An action's name is in Title Case, such as "Edit Task" or "More Actions". A reason is a sentence, such as "This item is in use and cannot be deleted." | "Click here to edit", "Edit task", a repeat of the label |

### Voice

- Use plain, concrete words for the actual object, action, or state. Choose clarity over cleverness.
- Write instructions to the person, in the active voice, in the imperative or present tense. Write "Search by name or phone number.", not "Search can be by name or phone number." Labels have no person, voice, or tense.
- Write a finished action in the past tense, without "has been", as in "Credit line increased."
- Write out every contraction in screen text, titles and buttons included, as in "cannot", "is not", and "You are". Write "Failed to Load", never "Didn't Load" or "Couldn't Load".
- Leave out "please" and "thank you", because they make the action sound optional.
- Use no capitals for emphasis.
- Never call the app "I", "me", or "we". Write "The application will be available soon."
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
| Search | Finding things | Look up, lookup |
| Log In (the button), Login (its page), Log Out | Signing in and out. An app that signs in through Microsoft writes "Log In with Microsoft" on the button. | Sign In, Sign Out, Log Off, "Login" on a button |
| Custom | Defined by an admin for others, such as a custom role | |
| User-defined | Made by a person for their own later use, such as a saved filter | |
| Opt in / opt-in | The verb and the adjective, as in "Opt in to notifications" and "Opt-in period" | |
| Opt out / opt-out | The verb and the adjective, as in "Opt out of notifications" and "Notification Opt-Out" | |
| 24-hour / 24 hours | The modifier and the length of time, as in "24-hour override period" and "Cancel within 24 hours." | |

Delete, Remove, and Revoke stay the words for an action that takes something away. Its color follows [Confirmations and Delete](../patterns/confirmations-and-delete.md) 2, not the word, so Remove Tag is plain.

### Dates, times, and values

| Value | Write | Not |
|---|---|---|
| Date | MM/DD/YYYY, such as 09/22/2026. MM/DD/YY only when space is short. MM/DD when the year does not matter. Month and year without the day. | 9/22/26, Sep 22 |
| Date in words | A four-digit year, such as "January 2020", "January 9, 2020", or "Thursday, January 9, 2020" | "9th Jan" |
| Time | 12-hour, with a space before AM or PM and before the zone, and no parentheses, such as 02:40 PM CST (CDT in summer). With seconds, 02:40:32 PM CST. | 2:40pm, 14:40, (CST) |
| Date and time | Joined by a space, such as 11/03/2026 02:05 PM CST | |
| Range | An en dash with no spaces, such as 01/05/2026–01/09/2026, A–C, 10–20, or January–March. After "from" or "between", use "to". | 01/05/2026 - 01/09/2026 |
| How long ago | "3d ago", with the full date on hover | |
| Money, a percentage, a count, a hidden amount | See [Money and Numbers](money-and-numbers.md) | |
| Missing value, empty optional pick | See [Empty States](empty-states.md) 9 | |
| Another negative number | In red, with a minus, such as -12 | |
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

Text in a table aligns left, and numbers align right. See [Money and Numbers](money-and-numbers.md) 4. A column heading gets a tooltip only when it needs explaining. The tooltip describes the column without abbreviations or symbols, and it never repeats the heading.

### Pointing at the screen

Name a part of the screen by its heading, and add "section" only when needed. Write the heading in initial capitals even if it shows in all capitals, with the abbreviations the heading uses, as in "the Manage Assignments section". Never refer to a part of the screen as "below", "page", "window", "modal", "panel", "pane", or "area".

### Links

A link in running text uses the Link color with an underline, and no other text uses that pair. A Link button uses the Link color and shows its underline only under the pointer. See [Button](../components/button.md) for the Link button.

On a record's page, phone numbers, emails, and websites link to call, email, or open, in the Link color, and they underline only on hover. A table shows them as plain text. See [Table](../components/table.md) 3.

### Changing copy

A copy change changes words only. It does not change the layout, data, flows, permissions, behavior, or visual design. Make a copy change only when the new words follow a rule on this page that the old words break.

Send questions that these rules do not answer to the VP of Product Innovation and Design.

## Composition

- Format with `aperia-ds5/format`. It has `formatDate` (09/22/2026), `formatMoment` (with time and zone), `dayRangeLabel`, `ago` ("3d ago"), `money`, `HIDDEN_MONEY`, `percent`, `plural`, and `listed`. Never format a date or an amount by hand.
- Show "3d ago" with `RelativeTime`, which puts the date on hover.
- `RelativeTime` reads the clock only in the browser. It works in a server component and in a prerendered page with no `Suspense`.
- `ago()` reads the clock when it is called, so use `RelativeTime` on a page.
