/** What the docs say about each component. File dependencies are read from the source (lib/registry.ts), never typed here. */
export type Prop = [name: string, type: string, what: string];
export type ComponentDoc = {
  slug: string;
  title: string;
  description: string;
  usage: string;
  props?: Prop[];
  /** When and how to use it: the design rules, in plain words. */
  rules?: string[];
  /** Files in /examples. The first is the main demo. `frame` shows it in its own window. */
  examples: { name: string; title?: string; frame?: boolean }[];
};

const one = (slug: string) => [{ name: `${slug}-demo` }];

export const groups: { title: string; items: ComponentDoc[] }[] = [
  {
    title: "Actions",
    items: [
      {
        slug: "button",
        title: "Button",
        description: "Starts an action. Ink for the main one, quieter styles for the rest.",
        usage: `<Button onClick={save}>Save bill</Button>`,
        props: [
          ["variant", `"default" | "outline" | "ghost" | "destructive" | "link"`, "How strongly it reads. Default is ink."],
          ["size", `"sm" | "md" | "lg" | "icon"`, "28, 32 or 40 px tall. Medium grows to 40 px on touch screens."],
          ["loading", "boolean", "Shows a spinner and blocks a second press."],
        ],
        rules: ["One default button per view. Everything else is outline or ghost.", "Name the action: “Save bill”, not “Submit”.", "An icon button always needs an aria-label."],
        examples: [{ name: "button-demo" }, { name: "button-sizes", title: "Sizes" }, { name: "button-loading", title: "Loading" }],
      },
      {
        slug: "menu",
        title: "Menu",
        description: "A short list of actions behind one button, such as the “⋯” on a row.",
        usage: `<Menu>\n  <MenuTrigger asChild>\n    <Button variant="ghost" size="icon" aria-label="Actions">…</Button>\n  </MenuTrigger>\n  <MenuContent>\n    <MenuItem onSelect={edit}>Edit</MenuItem>\n    <MenuItem tone="critical" onSelect={remove}>Delete</MenuItem>\n  </MenuContent>\n</Menu>`,
        props: [
          ["MenuItem tone", `"default" | "critical"`, "Critical is for actions that delete or can’t be undone."],
          ["MenuContent align", `"start" | "center" | "end"`, "Which edge lines up with the trigger. Default is end."],
          ["MenuRadioItem", "value", "One choice of a few, ticked when current. Goes inside MenuRadioGroup."],
          ["MenuCheckboxItem", "checked / onCheckedChange", "Something on or off, such as “Completed tasks”."],
        ],
        rules: ["Put the destructive item last, after a separator.", "A critical item still opens a confirm dialog."],
        examples: [{ name: "menu-demo" }, { name: "menu-choices", title: "Choices" }],
      },
      {
        slug: "confirm-dialog",
        title: "Confirm Dialog",
        description: "Asks before something is deleted or can’t be undone.",
        usage: `<ConfirmDialog\n  open={open}\n  onOpenChange={setOpen}\n  title="Delete this bill?"\n  description="This can’t be undone."\n  confirmLabel="Delete bill"\n  tone="destructive"\n  onConfirm={remove}\n/>`,
        props: [
          ["title", "ReactNode", "The question, naming the thing."],
          ["description", "ReactNode", "What will happen, and whether it can be undone."],
          ["confirmLabel", "string", "The action itself, not “OK”."],
          ["tone", `"default" | "destructive"`, "Destructive paints the confirm button red."],
          ["pending", "boolean", "Locks the dialog while the request runs."],
        ],
        rules: ["Required before any delete.", "Cancel has focus first, so Enter never deletes by accident.", "It stays open until you close it, so a failed request can show its error."],
        examples: one("confirm-dialog"),
      },
      {
        slug: "use-confirm",
        title: "useConfirm",
        description: "Confirm and prompt dialogs you can await, in place of the browser’s own.",
        usage: `const { ask, dialog } = useConfirm();\n\nconst remove = async () => {\n  if (!(await ask({ title: "Delete note?", description: "This can’t be undone." }))) return;\n  deleteNote();\n};\n\nreturn <>{dialog}</>;`,
        props: [
          ["useConfirm().ask", "(options) => Promise<boolean>", "True when confirmed, false when cancelled."],
          ["usePrompt().prompt", "(options) => Promise<string | null>", "The trimmed text, or null when cancelled."],
          ["options.validate", "(value) => string | null", "Prompt only. Return a message to keep the dialog open."],
        ],
        rules: ["Render {dialog} once in the component.", "Use Confirm Dialog instead when you need to show a pending state or an error."],
        examples: one("use-confirm"),
      },
      { slug: "context-menu", title: "Context Menu", description: "The right-click menu for one thing on the page.", usage: `<ContextMenu>\n  <ContextMenuTrigger>{note.title}</ContextMenuTrigger>\n  <ContextMenuContent>\n    <ContextMenuItem onSelect={rename}>Rename</ContextMenuItem>\n    <ContextMenuSeparator />\n    <ContextMenuItem tone="critical" onSelect={remove}>Delete</ContextMenuItem>\n  </ContextMenuContent>\n</ContextMenu>`, props: [["ContextMenuItem tone", `"default" | "critical"`, "Critical is for actions that delete or can’t be undone."]], rules: ["Everything in it must also be reachable another way, such as a “⋯” menu.", "Never replace the browser’s menu on text fields. People need paste and spelling there."], examples: one("context-menu") },
    ],
  },
  {
    title: "Inputs",
    items: [
      {
        slug: "field",
        title: "Field",
        description: "Label, hint and error for one control, wired up for screen readers.",
        usage: `<Field label="PIN code" required error={errors.pin}>\n  <Input inputMode="numeric" />\n</Field>`,
        props: [
          ["label", "ReactNode", "Always visible. A placeholder is not a label."],
          ["error", "string", "Replaces the hint and marks the control invalid."],
          ["hint", "ReactNode", "One short line of help."],
          ["required / optional", "boolean", "Adds a star or “(optional)” to the label."],
        ],
        rules: ["Wrap every form control in a Field.", "Say what to do: “Enter all 6 digits.”, not “Invalid PIN”."],
        examples: one("field"),
      },
      {
        slug: "input",
        title: "Input",
        description: "One line of text, with room for a prefix or a button inside. Includes PasswordInput.",
        usage: `<Input prefix="₹" inputMode="decimal" />\n<PasswordInput autoComplete="current-password" />`,
        props: [
          ["prefix", "ReactNode", "Text or icon inside the left edge."],
          ["suffix", "ReactNode", "A small button or key hint inside the right edge."],
          ["…", "input attributes", "Everything a native input takes."],
        ],
        rules: ["Set inputMode so phones show the right keyboard."],
        examples: one("input"),
      },
      { slug: "textarea", title: "Textarea", description: "Several lines of text.", usage: `<Textarea placeholder="Add a note" />`, rules: ["Use this instead of a bare <textarea>, which browsers draw in a monospace face."], examples: one("textarea") },
      { slug: "checkbox", title: "Checkbox", description: "Yes or no, saved with the rest of the form.", usage: `<label className="flex items-center gap-2.5">\n  <Checkbox defaultChecked /> Print a copy\n</label>`, rules: ["For a setting that applies at once, use Switch."], examples: one("checkbox") },
      {
        slug: "switch",
        title: "Switch",
        description: "Turns one setting on or off, straight away.",
        usage: `<Switch checked={on} onCheckedChange={setOn} aria-label="Daily summary" />`,
        props: [
          ["checked / onCheckedChange", "boolean / (on) => void", "The state."],
          ["size", `"sm" | "md"`, "16 or 20 px tall."],
        ],
        rules: ["The change applies at once. In a form with a Save button, use a Checkbox."],
        examples: one("switch"),
      },
      {
        slug: "select",
        title: "Select",
        description: "Pick one from a short list.",
        usage: `<Select value={rate} onValueChange={setRate} options={rates} />`,
        props: [
          ["options", "{ value, label, disabled? }[]", "The choices, usually from your API."],
          ["value / onValueChange", "string / (value) => void", "The state."],
          ["placeholder", "string", "Shown when nothing is chosen."],
        ],
        rules: ["Past about ten options, use Combobox.", "For two or three, show them all with Segmented."],
        examples: one("select"),
      },
      {
        slug: "combobox",
        title: "Combobox",
        description: "Search a long list and pick one of its entries.",
        usage: `<Combobox value={supplier} onValueChange={setSupplier} options={suppliers} />`,
        props: [
          ["options", "{ value, label, description?, disabled? }[]", "The full list. It filters as you type."],
          ["emptyText", "string", "Shown when nothing matches."],
        ],
        rules: ["Only a listed value can be chosen. For free text, use Suggest Input."],
        examples: one("combobox"),
      },
      { slug: "suggest-input", title: "Suggest Input", description: "Free text with suggestions underneath.", usage: `<SuggestInput value={city} onChange={setCity} suggestions={cities} />`, props: [["suggestions", "string[]", "Offered, never enforced."], ["value / onChange", "string / (value) => void", "The text."]], examples: one("suggest-input") },
      {
        slug: "date-picker",
        title: "Date Picker",
        description: "A calendar that shows dates as 22 Dec 2026 on every device.",
        usage: `<DatePicker value={date} onChange={setDate} min="2026-04-01" />`,
        props: [
          ["value / onChange", "yyyy-MM-dd", "Plain date text, with no time zone to get wrong."],
          ["min / max", "yyyy-MM-dd", "Days outside are disabled. Both ends count."],
        ],
        rules: ["Never use a native date input. It shows a different format on each device."],
        examples: one("date-picker"),
      },
      {
        slug: "choice",
        title: "Choice",
        description: "A few options, all visible. ChoiceCards for big decisions, Segmented for views.",
        usage: `<ChoiceCards value={kind} onValueChange={setKind} options={kinds} />\n<Segmented aria-label="Period" value={view} onValueChange={setView} options={views} />`,
        props: [
          ["options", "{ value, label, description?, disabled? }[]", "Two to four works best."],
          ["columns", "1 | 2 | 3", "ChoiceCards only."],
        ],
        rules: ["Arrow keys move between options.", "Segmented switches what is shown. Tabs switch between sections of one thing."],
        examples: [{ name: "choice-demo" }, { name: "choice-segmented", title: "Segmented" }],
      },
      { slug: "otp-input", title: "OTP Input", description: "One box per digit, with paste and SMS autofill.", usage: `<OtpInput value={code} onChange={setCode} />`, props: [["length", "number", "How many digits. Default 6."], ["value / onChange", "string / (value) => void", "The digits as one string."]], examples: one("otp-input") },
      {
        slug: "barcode-input",
        title: "Barcode Input",
        description: "Tells a scanner from a person typing, in one box.",
        usage: `<BarcodeInput aria-label="Item" onScan={addByCode} onSubmitText={search} />`,
        props: [
          ["onScan", "(code) => void", "Fast keys ending in Enter. The box clears for the next scan."],
          ["onSubmitText", "(text) => void", "Typed text and Enter. The box keeps it."],
          ["maxGapMs / minLength", "number", "What counts as a scan. Default 50 ms and 4 characters."],
        ],
        rules: ["Keep it focused after every action, so the next scan always lands."],
        examples: one("barcode-input"),
      },
      { slug: "month-calendar", title: "Month Calendar", description: "A month that stays on the page, with a dot on days that hold something.", usage: `<MonthCalendar value={day} onChange={setDay} today={today} counts={{ "2026-12-18": 3 }} noun={["entry", "entries"]} />`, props: [["value / onChange", "string", "The chosen day, yyyy-MM-dd."], ["today", "string", "Pass it in, so the server and the browser agree."], ["counts", "Record<string, number>", "How many things each day holds."], ["noun", "[string, string]", "What is counted, for screen readers."], ["max", "string", "The last day that can be picked."]], rules: ["To fill in a date in a form, use Date Picker."], examples: one("month-calendar") },
    ],
  },
  {
    title: "Display",
    items: [
      { slug: "card", title: "Card", description: "A flat raised surface with a hairline edge.", usage: `<Card>…</Card>`, rules: ["No shadow. Only floating layers cast one.", "Don’t put a card inside a card."], examples: one("card") },
      { slug: "badge", title: "Badge", description: "A word or two of status or category.", usage: `<Badge tint="amber">Exp 03/27</Badge>`, props: [["tint", `"slate" | "blue" | "green" | "amber" | "red" | "violet" | "pink"`, "Default is slate."]], rules: ["The word carries the meaning; the tint only helps.", "Red for expired or blocked, amber for near a limit, green for done, slate for draft."], examples: one("badge") },
      {
        slug: "callout",
        title: "Callout",
        description: "A message that stays on the page: a note, a warning, an error.",
        usage: `<Callout tone="critical">Couldn’t save that. Try again.</Callout>`,
        props: [
          ["tone", `"info" | "success" | "warning" | "critical"`, "Sets the icon and its colour."],
          ["title", "ReactNode", "Optional bold first line."],
          ["action", "ReactNode", "One small button on the right."],
        ],
        rules: ["Say what happened and what to do next. Never show a raw error code.", "For something brief that needs no answer, use Toast."],
        examples: one("callout"),
      },
      { slug: "avatar", title: "Avatar", description: "A person’s picture, or their initials.", usage: `<Avatar name="Asha Raman" src={photo} />\n<AvatarGroup people={team} max={3} />`, props: [["name", "string", "Read aloud, and used for the initials."], ["size", `"sm" | "md" | "lg"`, "24, 32 or 40 px."], ["max", "number", "AvatarGroup only. The rest become “+3”."]], examples: one("avatar") },
      { slug: "kbd", title: "Kbd", description: "A key on the keyboard.", usage: `<Kbd>Ctrl</Kbd> <Kbd>K</Kbd>`, examples: one("kbd") },
      { slug: "progress", title: "Progress", description: "A thin bar for how far along something is.", usage: `<Progress label="Shop set-up" value={4} max={6} />`, props: [["value / max", "number", "Max is 100 unless you set it."], ["label", "string", "Required, for screen readers."]], examples: one("progress") },
      { slug: "progress-ring", title: "Progress Ring", description: "The day’s progress as a ring, with the figure inside.", usage: `<ProgressRing value={60} label="Tasks done">3/5</ProgressRing>`, props: [["value", "number", "0 to 100."], ["size / stroke", "number", "In px. Default 112 and 8."]], examples: one("progress-ring") },
      { slug: "skeleton", title: "Skeleton", description: "Holds the place of content that is loading.", usage: `<Skeleton className="h-4 w-40" />`, rules: ["Match the shape of what is coming, so nothing jumps.", "No spinners for page content."], examples: one("skeleton") },
      { slug: "empty-state", title: "Empty State", description: "One quiet line and what to do next.", usage: `<EmptyState title="No bills yet." action={<Button>New bill</Button>} />`, props: [["description", "ReactNode", "For a whole empty page: the title grows, and this says what to do."], ["action", "ReactNode", "One button."]], examples: one("empty-state") },
      { slug: "separator", title: "Separator", description: "A hairline between groups.", usage: `<Separator className="my-4" />`, props: [["orientation", `"horizontal" | "vertical"`, "Default is horizontal."]], examples: one("separator") },
      { slug: "barcode", title: "Barcode", description: "Draws EAN-13 or Code 128 as sharp SVG.", usage: `<BarcodeSvg code="8901234567894" className="h-16 w-full" />`, props: [["code", "string", "A valid 13-digit code becomes EAN-13. Anything else becomes Code 128."]], rules: ["Print it in black on white, at its natural proportions."], examples: one("barcode") },
      { slug: "accordion", title: "Accordion", description: "Questions and answers that open in place.", usage: `<Accordion items={[{ id: "export", title: "Can I take my data out?", content: "Yes." }]} />`, props: [["items", "{ id, title, content }[]", "One row each."], ["defaultOpen", "string[]", "Ids of the rows that start open."]], rules: ["Don’t hide something everyone needs. If most people open it, show it."], examples: one("accordion") },
      { slug: "announcement", title: "Announcement", description: "A notice for everyone, across the top. It stays closed once closed.", usage: `<Announcement id="servers-dec" tone="warning">We are moving servers on Sunday.</Announcement>`, props: [["id", "string", "Closing is remembered under this. A new notice needs a new id."], ["tone", `"info" | "success" | "warning"`, "Sets the icon and tint."], ["action", "ReactNode", "One link or button."]], rules: ["For a message about what someone just did, use Callout or Toast."], examples: one("announcement") },
      { slug: "tip", title: "Tip", description: "One short hint a day about something the app already does.", usage: `<Tip today={today} tips={["Press ? to see every keyboard shortcut."]} />`, props: [["tips", "string[]", "One is picked by the date."], ["today", "string", "yyyy-MM-dd."]], examples: one("tip") },
      { slug: "snippet", title: "Snippet", description: "Code in a message or a note, with a copy button.", usage: `<Snippet lang="ts" code={code} />`, props: [["code", "string", "What gets shown and copied."], ["lang", "string", "The label at the top."], ["children", "ReactNode", "Highlighted code, if you have it."]], rules: ["Longer than 14 lines, it folds and offers the rest."], examples: one("snippet") },
      { slug: "whats-new", title: "What’s New", description: "What changed in a release: one line that opens into a few slides.", usage: `<WhatsNew id="v10.1" slides={slides} allHref="/changelog" />`, props: [["id", "string", "The release. A new id shows it again."], ["slides", "{ title, body, art, action }[]", "Two to four, the best one first."], ["allHref", "string", "Link to the full list."]], rules: ["It starts as one line and never opens by itself.", "For a notice people must see, use Announcement."], examples: one("whats-new") },
      { slug: "reminder-card", title: "Reminder Card", description: "Something whose time has come, to finish or put off.", usage: `<ReminderStack>
  {due.map((t) => (
    <ReminderCard key={t.id} title={t.title} note="Due at 4 pm" onDone={…} onSnooze={…} onDismiss={…} />
  ))}
</ReminderStack>`, props: [["note", "string", "Why it is here now."], ["onDone / onSnooze / onDismiss", "() => void", "The three ways to answer it."], ["ReminderStack max", "number", "Cards shown at once. Default 3, then “and 2 more”."]], rules: ["It stays until it is answered. For a message that leaves by itself, use Toast."], examples: one("reminder-card") },
    ],
  },
  {
    title: "Data",
    items: [
      {
        slug: "data-table",
        title: "Data Table",
        description: "Rows and columns for registers and reports, with sortable headers.",
        usage: `<DataTable\n  label="Bills"\n  rows={bills}\n  getKey={(b) => b.id}\n  columns={[\n    { key: "no", header: "Bill", cell: (b) => b.no },\n    { key: "amount", header: "Amount", numeric: true, cell: (b) => formatMoney(b.amount) },\n  ]}\n  emptyTitle="No bills yet."\n/>`,
        props: [
          ["columns", "TableColumn<T>[]", "numeric aligns right in mono. sortable makes the header a button."],
          ["sort / onSortChange", "SortState", "You sort the rows, here or on the server."],
          ["loading", "boolean", "Shows skeleton rows."],
          ["onRowClick", "(row) => void", "Opens the row. Works with Enter too."],
        ],
        rules: ["Right-align numbers so digits line up.", "On a phone it scrolls inside its own frame. If people read it mostly on phones, use Data List."],
        examples: one("data-table"),
      },
      {
        slug: "data-list",
        title: "Data List",
        description: "Columns on a desktop, two-line rows on a phone.",
        usage: `<DataList\n  items={parties}\n  getKey={(p) => p.id}\n  columns={columns}\n  stacked={(p) => <span>{p.name}</span>}\n  onSelect={open}\n  emptyTitle="No suppliers yet."\n/>`,
        props: [
          ["columns", "DataColumn<T>[]", "track is a CSS grid size, such as “120px” or “minmax(0,2fr)”."],
          ["stacked", "(row) => ReactNode", "The phone layout."],
          ["onSelect / selectedKey", "(row) => void / string", "Rows become buttons, and one is highlighted."],
        ],
        examples: one("data-list"),
      },
      {
        slug: "document-grid",
        title: "Document Grid",
        description: "Line entry for bills and purchases, made for the keyboard.",
        usage: `<DocumentGrid\n  label="Purchase lines"\n  rows={lines}\n  getKey={(l) => l.id}\n  columns={columns}\n  onAddRow={add}\n  onRemoveRow={remove}\n/>`,
        props: [
          ["columns", "GridColumn<T>[]", "cell returns the Input or Combobox."],
          ["onAddRow", "() => void", "Enter on the last cell calls it, then focus moves to the new line."],
          ["onRemoveRow", "(index) => void", "Ctrl + Delete, or the bin button."],
        ],
        rules: ["Enter moves on, Shift + Enter goes back, ↑ and ↓ change line.", "The grid only moves focus. You own the values and the maths."],
        examples: one("document-grid"),
      },
      { slug: "search-input", title: "Search Input", description: "The search box above a list. Press / to jump to it.", usage: `<SearchInput value={query} onChange={setQuery} label="Search medicines" placeholder="Name or barcode" />`, props: [["slashToFocus", "boolean", "On by default. Only one per page."]], rules: ["Esc clears it."], examples: one("search-input") },
      { slug: "filter-bar", title: "Filter Bar", description: "Filter fields in a row, with one button to clear them.", usage: `<FilterBar canClear={filtered} onClear={clear}>\n  <Field label="From">…</Field>\n</FilterBar>`, props: [["canClear", "boolean", "Turn on when any filter is set."], ["onClear", "() => void", "Leave out to hide the button."]], examples: one("filter-bar") },
      { slug: "pagination", title: "Pagination", description: "Where you are in a long list, with previous and next.", usage: `<Pagination page={0} size={50} totalItems={312} totalPages={7} onPageChange={setPage} />`, props: [["page", "number", "Starts at 0."], ["noun", "string", "Used when the list is empty: “No bills”."]], examples: one("pagination") },
      { slug: "day-chart", title: "Day Chart", description: "Counts by day as bars, readable by mouse, keyboard and screen reader.", usage: `<DayChart label="Bills a day" days={["21 Dec", "22 Dec"]} series={[{ name: "Bills", values: [114, 126] }]} />`, props: [["days", "string[]", "Oldest first."], ["series", "{ name, values }[]", "Up to three. They stack, and a legend shows from two."], ["format", "(n) => string", "Adds a unit or shortens. Default groups digits the Indian way."], ["height", "number", "The plot, in pixels. Default 160."]], rules: ["Keep a series in the same place when a filter changes, so its colour stays the same.", "For one figure, set the figure in large type. It needs no chart.", "The three chart colours are checked for colour-blind readers, in light and dark."], examples: [{ name: "day-chart-demo" }, { name: "day-chart-stacked", title: "Stacked" }] },
      { slug: "filter-pills", title: "Filter Pills", description: "One filter with a few choices, all in view.", usage: `<FilterPills label="File type" options={types} value={type} onValueChange={setType} />`, props: [["options", "{ value, label, count? }[]", "Put “All” first."], ["label", "string", "Names the group for screen readers."], ["children", "ReactNode", "Anything after the pills, such as a “New folder” button."]], rules: ["For several filters at once, use Filter Bar.", "To switch how the same things are drawn, use Segmented."], examples: one("filter-pills") },
      { slug: "metric-card", title: "Metric Card", description: "One figure, how it compares, and its last few days.", usage: `<MetricCard label="Steps" value="7,412" note="12% more than usual" tint="green" points={week} />`, props: [["value", "string | null", "Formatted, with its unit. Null says “No data”."], ["points", "(number | null)[]", "Recent days, oldest first."], ["at", "number", "Which point the value belongs to. Default is the last."], ["href", "string", "Makes the whole card a link."]], rules: ["The bars are a hint, not a chart. Put exact figures on the page it opens, with Day Chart.", "Say the comparison in words. Colour does not mean good or bad here."], examples: one("metric-card") },
      { slug: "activity-rings", title: "Activity Rings", description: "A few goals as rings inside each other.", usage: `<ActivityRings rings={[{ label: "Steps", value: 74, tint: "green" }]} />`, props: [["rings", "{ label, value, tint }[]", "0 to 100 each, the outside ring first."], ["size / stroke / gap", "number", "In pixels. 36, 3.6 and 2 make a small one for a week strip."]], rules: ["Up to three rings. For one goal, use Progress Ring.", "Show the figures beside them. A ring alone is hard to read."], examples: one("activity-rings") },
      { slug: "usage-meter", title: "Usage Meter", description: "How much of a limit is used.", usage: `<UsageMeter label="Runs this month" value={42} max={100} note="Starts again on 1 January" />`, props: [["value / max", "number", "Used, and the limit."], ["note", "string", "When it resets, or what to do at the limit."]], rules: ["Say when it resets before people reach the limit."], examples: one("usage-meter") },
    ],
  },
  {
    title: "Overlays",
    items: [
      {
        slug: "dialog",
        title: "Dialog",
        description: "A short task on top of the page. A bottom sheet on phones.",
        usage: `<Dialog>\n  <DialogTrigger asChild><Button>Add customer</Button></DialogTrigger>\n  <DialogContent title="Add customer" footer={<Button>Add</Button>}>…</DialogContent>\n</Dialog>`,
        props: [
          ["title", "ReactNode", "Required. It is the dialog’s name."],
          ["description", "ReactNode", "One line under the title."],
          ["footer", "ReactNode", "Cancel, then the main button."],
          ["hideClose", "boolean", "Hides the ×. Esc still works."],
        ],
        rules: ["For more than about four fields, use Sheet or a page.", "Never open a dialog from a dialog, except to confirm."],
        examples: one("dialog"),
      },
      { slug: "sheet", title: "Sheet", description: "A drawer from the right for details and edits, with the list still in view.", usage: `<Sheet open={open} onOpenChange={setOpen} title="Edit medicine">…</Sheet>`, props: [["title", "ReactNode", "Required. It is the sheet’s name."], ["open / onOpenChange", "boolean / (open) => void", "The state."]], examples: one("sheet") },
      { slug: "popover", title: "Popover", description: "A small layer beside the thing that opened it.", usage: `<Popover>\n  <PopoverTrigger asChild><Button>Details</Button></PopoverTrigger>\n  <PopoverContent>…</PopoverContent>\n</Popover>`, examples: one("popover") },
      { slug: "tooltip", title: "Tooltip", description: "A short hint on hover or focus.", usage: `<Tooltip>\n  <TooltipTrigger asChild>…</TooltipTrigger>\n  <TooltipContent>Print</TooltipContent>\n</Tooltip>`, rules: ["Wrap your app in TooltipProvider once.", "Touch screens never show it, so don’t hide anything people need."], examples: one("tooltip") },
      {
        slug: "command",
        title: "Command",
        description: "Search and run anything from the keyboard.",
        usage: `<CommandDialog open={open} onOpenChange={setOpen}>\n  <CommandInput placeholder="Search…" />\n  <CommandList>\n    <CommandItem onSelect={newBill}>New bill</CommandItem>\n  </CommandList>\n</CommandDialog>`,
        rules: ["Open it with Ctrl or ⌘ + K.", "Show each action’s own shortcut, so people learn it."],
        examples: one("command"),
      },
      { slug: "toast", title: "Toast", description: "A brief message that leaves by itself.", usage: `// once, near the root\n<Toaster />\n\n// anywhere\ntoast.success("Bill saved.");`, rules: ["Good for “done” and “undo”.", "An error the person must fix belongs next to the problem, in a Callout or Field."], examples: one("toast") },
      { slug: "share-dialog", title: "Share Dialog", description: "Turns one thing into a public link, and back.", usage: `<ShareDialog open={open} onOpenChange={setOpen} title="Share note" noun="this note" url={url} onToggle={setShared} />`, props: [["url", "string | null", "Null while it is private."], ["onToggle", "(on) => void", "Create the link or remove it."], ["detail", "string", "What someone with the link will see."], ["pending / error", "boolean / string", "The request."]], rules: ["Nothing is public until someone presses Create link."], examples: one("share-dialog") },
      { slug: "shortcuts-dialog", title: "Shortcuts Dialog", description: "Every keyboard shortcut on one sheet.", usage: `<ShortcutsDialog open={open} onOpenChange={setOpen} groups={[{ title: "General", items: [{ label: "Search", keys: ["Ctrl", "+", "K"] }] }]} />`, props: [["groups", "{ title, items }[]", "Each item has a label and its keys. “then”, “to”, “or” and “+” are set as plain words."]], rules: ["Open it with ?, and from the help menu."], examples: one("shortcuts-dialog") },
    ],
  },
  {
    title: "Navigation and pages",
    items: [
      { slug: "tabs", title: "Tabs", description: "Sections of one thing, one at a time.", usage: `<Tabs defaultValue="details">\n  <TabsList>\n    <TabsTrigger value="details">Details</TabsTrigger>\n  </TabsList>\n  <TabsContent value="details">…</TabsContent>\n</Tabs>`, examples: one("tabs") },
      { slug: "page-header", title: "Page Header", description: "The title on the left, one main action on the right.", usage: `<PageHeader title="Medicines" actions={<Button>Add medicine</Button>} />`, props: [["as", `"h1" | "h2"`, "Use h2 when the page already has a heading."], ["eyebrow", "ReactNode", "A small line above, such as the section."], ["description", "ReactNode", "One sentence under the title."], ["actions", "ReactNode", "Buttons, with one default at most."]], examples: one("page-header") },
      {
        slug: "app-shell",
        title: "App Shell",
        description: "Sidebar, top bar and page: the frame every product shares.",
        usage: `<AppShell brand="Product" nav={nav} current={pathname} linkAs={Link}>\n  {children}\n</AppShell>`,
        props: [
          ["nav", "NavGroup[]", "Groups with an icon and items. Mark unbuilt pages with soon."],
          ["current", "string", "The href on screen. It fills the breadcrumb too."],
          ["width", `"workspace" | "operations" | "full"`, "1120 px, 1280 px or everything."],
          ["linkAs", "ElementType", "Your router’s link. Default is a plain <a>."],
        ],
        rules: ["Hide pages a person may not open. Don’t grey them out.", "Ctrl or ⌘ + B opens and closes it."],
        examples: [{ name: "app-shell-demo", frame: true }],
      },
      { slug: "list-page", title: "List Page", description: "Header, toolbar, list, pager: the shell of every list screen.", usage: `<ListPage title="Medicines" actions={…} toolbar={<SearchInput … />} footer={<Pagination … />}>\n  <DataTable … />\n</ListPage>`, props: [["toolbar", "ReactNode", "Search and filters in one row."], ["footer", "ReactNode", "The pager."]], examples: [{ name: "medicine-list", frame: true }] },
      { slug: "form-page", title: "Form Page", description: "A full-page form with Save always in reach.", usage: `<FormPage title="Purchase entry" onSubmit={save} saving={saving} onCancel={back}>\n  <Card>…</Card>\n</FormPage>`, props: [["error", "ReactNode", "A message for the whole form."], ["saving", "boolean", "Shows the spinner on Save."], ["canSubmit", "boolean", "Turn off until something changes."]], rules: ["Ctrl or ⌘ + Enter saves from anywhere. Esc cancels."], examples: [{ name: "purchase-entry", frame: true }] },
      { slug: "report-page", title: "Report Page", description: "Filters, headline figures and the table behind them.", usage: `<ReportPage title="Sales register" filters={<FilterBar>…</FilterBar>} figures={figures}>\n  <DataTable … />\n</ReportPage>`, props: [["figures", "{ label, value, hint? }[]", "Up to four totals above the table."]], examples: [{ name: "sales-report", frame: true }] },
    ],
  },
  {
    title: "Workspace",
    items: [
      { slug: "task-row", title: "Task Row", description: "One task: a round check, the words, when it is due.", usage: `<ul>\n  <TaskRow title="Book tickets" done={done} onDoneChange={setDone} meta="Today" />\n</ul>`, props: [["meta", "ReactNode", "Short text on the right."], ["overdue", "boolean", "Paints meta in the critical colour."], ["onDelete", "() => void", "Adds a bin that shows on hover and focus."]], examples: one("task-row") },
      { slug: "chat", title: "Chat", description: "Messages and the box you type in.", usage: `<ChatMessage role="user">Hello</ChatMessage>\n<ChatComposer value={text} onChange={setText} onSubmit={send} />`, props: [["ChatMessage role", `"user" | "assistant"`, "Who said it."], ["ChatMessage busy", "boolean", "The reply is still arriving."], ["ChatComposer tools", "ReactNode", "Buttons in the bar."], ["ChatComposer onStop", "() => void", "Give it while a reply is being written: Send becomes Stop."]], rules: ["Enter sends. Shift + Enter adds a line."], examples: one("chat") },
      { slug: "activity-line", title: "Activity Line", description: "What the app is doing right now, and how it ended.", usage: `<ActivityLine icon={<Mail />} state="running">Reading your mail…</ActivityLine>`, props: [["state", `"running" | "done" | "error"`, "Spinner, tick or warning."]], examples: one("activity-line") },
      { slug: "record-button", title: "Record Button", description: "Makes it plain that the microphone is on.", usage: `const { recording, seconds, toggle } = useRecorder(upload, showError);\n\n<RecordButton recording={recording} seconds={seconds} onToggle={toggle} />`, props: [["recording / onToggle", "boolean / () => void", "useRecorder gives you these, or bring your own recorder."], ["seconds", "number", "Time so far."]], examples: one("record-button") },
      { slug: "audio-player", title: "Audio Player", description: "A voice note drawn as its own waveform.", usage: `<AudioPlayer src={url} label="Voice note" />`, props: [["src", "string", "Any address the browser can fetch."], ["label", "string", "Names the clip for screen readers."]], rules: ["Only one clip plays at a time.", "← and → skip 5 seconds."], examples: one("audio-player") },
      { slug: "file-preview-list", title: "File Preview List", description: "Files picked but not sent yet, with previews.", usage: `<FilePreviewList files={files} onRemove={removeAt} />`, props: [["files", "File[]", "From a file input or a drop."], ["onRemove", "(index) => void", "Takes one out."]], examples: one("file-preview-list") },
      { slug: "quick-add", title: "Quick Add", description: "A task box that reads dates, times, priorities and repeats as you type.", usage: `<QuickAdd today={today} onAdd={(task) => save(task)} />`, props: [["onAdd", "(task) => void", "Gets { title, due, time, priority, repeat }."], ["today", "string", "yyyy-MM-dd. “Tomorrow” is counted from it."], ["defaultDue", "string", "Used when the text names no day."]], rules: ["It reads today, tomorrow, next week, weekday names, “at 4pm”, p1 to p4 and “every week”.", "A choice made by hand wins over the text."], examples: one("quick-add") },
      { slug: "week-strip", title: "Week Strip", description: "The last seven days, and which of them are done.", usage: `<WeekStrip marked={["2026-12-21"]} today={today} markedLabel="entry written" />`, props: [["marked", "string[]", "Days to mark, yyyy-MM-dd."], ["markedLabel", "string", "What a filled dot means, for screen readers."], ["onSelect", "(day) => void", "Makes each day a button."], ["streakOf(marked, today)", "number", "Days in a row. Today not being done yet doesn’t break it."]], examples: one("week-strip") },
      { slug: "sortable-list", title: "Sortable List", description: "A list people put in their own order, by dragging or by keyboard.", usage: `<SortableList items={cards} getId={(c) => c.id} getLabel={(c) => c.title} onReorder={setCards}>\n  {(card) => <p>{card.title}</p>}\n</SortableList>`, props: [["getLabel", "(item) => string", "Names the item when it moves."], ["onReorder", "(items) => void", "Called with the new order."]], rules: ["Focus a grip and press ↑ or ↓ to move without dragging."], examples: one("sortable-list") },
      { slug: "save-status", title: "Save Status", description: "Says whether your work is safe.", usage: `const state = useAutosave(text, saveNote);\n\n<SaveStatus state={state} />`, props: [["state", `"idle" | "saving" | "saved" | "error"`, "Comes from useAutosave, which saves shortly after typing stops and retries three times."]], rules: ["With autosave there is no Save button, so this must always be in view."], examples: one("save-status") },
      { slug: "model-picker", title: "Model Picker", description: "Chooses which AI model answers.", usage: `<ModelPicker groups={groups} value={model} onValueChange={setModel} onSetup={connect} />`, props: [["groups", "ModelGroup[]", "Models by provider, each with a label and a note."], ["models[].setup", "string", "Set when it can’t be used yet: the button’s words."], ["onSetup", "(id) => void", "That button was pressed."]], rules: ["Say what a model is good at, not its version number."], examples: one("model-picker") },
      { slug: "draft-card", title: "Draft Card", description: "Something an assistant prepared, waiting for a yes.", usage: `<DraftCard kind="Task" title="Send the invoice" facts={["Due today"]} confirmLabel="Create task" onConfirm={create} />`, props: [["confirmLabel", "string", "Exactly what the button does."], ["done", "ReactNode", "Replaces the buttons once it is done."], ["facts", "string[]", "Short details worth checking."], ["onDiscard", "() => void", "Adds a Discard button."]], rules: ["An assistant never saves, sends or deletes on its own. It drafts, and a person presses the button."], examples: one("draft-card") },
      { slug: "quick-capture", title: "Quick Capture", description: "One bar for a to-do, a journal line or a question.", usage: `<QuickCapture modes={modes} mode={mode} onModeChange={setMode} onSubmit={(text, mode) => save(text, mode)} />`, props: [["modes", "CaptureMode[]", "Each has a label, icon, placeholder and submitLabel."], ["onSubmit", "(text, mode) => string | void", "Return a short line to say what happened."], ["ref", "Ref<HTMLInputElement>", "Focus it from a button elsewhere on the page."]], rules: ["Two to four kinds. Each keeps its own unsent text.", "When everything is a task with dates and priorities, use Quick Add."], examples: one("quick-capture") },
      { slug: "day-agenda", title: "Day Agenda", description: "The next seven days, with events and tasks in one list.", usage: `<DayAgenda items={items} today={today} day={day} onDayChange={setDay} onDoneChange={setDone} />`, props: [["items", "AgendaItem[]", "{ id, kind, title, day, time?, done?, href? }."], ["day / onDayChange", "string / (day) => void", "The day on screen, yyyy-MM-dd."], ["onAdd", "() => void", "Adds “Add a to-do” to an empty day."], ["loading", "boolean", "Says it is loading, not that the day is empty."]], rules: ["Late tasks show on today only, above the rest.", "For the days behind you, use Week Strip."], examples: one("day-agenda") },
      { slug: "widget-card", title: "Widget Card", description: "A small live view of a few things, sized like a phone widget.", usage: `<WidgetCard title="Today" tint="green" blocks={blocks} onDoneChange={setDone} />`, props: [["blocks", "WidgetBlock[]", "One to three. Each has lines, buttons or an empty message."], ["size", "\"small\" | \"medium\" | \"large\"", "155, 155 or 326 px tall. Two medium ones and a 16 px gap match a large one."], ["onDoneChange", "(id, done) => void", "Lets people tick lines that have done set."], ["menu", "ReactNode", "Top right, usually a “⋯” menu."]], rules: ["It shows only the lines that fit whole, and says how many are left."], examples: one("widget-card") },
      { slug: "automation-row", title: "Automation Row", description: "Something the app does by itself, and what it last did.", usage: `<ul>
  <AutomationRow title="Morning brief" when="Every weekday at 8 am" enabled={on} onEnabledChange={setOn} onRun={run} onEdit={edit} onDelete={remove} />
</ul>`, props: [["when", "string", "When it runs, and what comes next."], ["reads", "string", "What it looks at."], ["runs", "AutomationRun[]", "Newest first. The first shows in the row."], ["problem", "string", "Why it stopped, and how to fix it."]], rules: ["Always say what it reads.", "When it stops by itself, say why in the row."], examples: one("automation-row") },
      { slug: "thinking", title: "Thinking", description: "What shows before a reply’s first words.", usage: `<ChatMessage role="assistant" busy>
  <Thinking>Thinking it through…</Thinking>
</ChatMessage>`, props: [["children", "ReactNode", "Default is “Thinking…”."]], rules: ["Once you know what it is doing, use Activity Line or Research Steps."], examples: one("thinking") },
      { slug: "research-steps", title: "Research Steps", description: "What an assistant is searching for and reading.", usage: `<ResearchSteps steps={steps} folded={answer !== ""} />`, props: [["steps", "{ kind, text }[]", "Kind is \"search\" or \"read\". The last four show."], ["folded", "boolean", "Turn on when the answer starts."]], rules: ["Fold it when the answer starts, so the text does not move."], examples: one("research-steps") },
      { slug: "sources", title: "Sources", description: "The web pages behind an answer.", usage: `<Sources sources={[{ title: "Repotting ferns", url: "https://example.org/ferns" }]} />`, props: [["sources", "{ title, url }[]", "In the order the text cites them. Check that each url starts with https."]], rules: ["Show it under every answer that used the web.", "It draws the site’s first letter and loads nothing, so sites never learn who reads the answer."], examples: one("sources") },
      { slug: "follow-ups", title: "Follow Ups", description: "Suggested next messages under the newest answer.", usage: `<FollowUps items={suggestions} onPick={send} disabled={busy} />`, props: [["items", "string[]", "Two or three, written as the person would say them."], ["onPick", "(text) => void", "Sends it."]], rules: ["Only under the newest answer."], examples: one("follow-ups") },
      { slug: "reply-actions", title: "Reply Actions", description: "Copy, save, hear, redo or branch off from a reply.", usage: `<ReplyActions text={reply} onSaveNote={saveNote} onRedo={redo} onBranch={branch} />`, props: [["text", "string", "The reply as plain words."], ["onSaveNote", "() => Promise<boolean>", "Resolves to whether it was saved."], ["onRedo", "() => void", "Give it to the newest reply only."], ["onBranch", "() => void", "Starts a sub chat."]], rules: ["A button shows only when you give it something to do. Reading aloud shows when the device has a voice."], examples: one("reply-actions") },
      { slug: "reply-options", title: "Reply Options", description: "How much work goes into the next answer.", usage: `<ReplyOptions modes={modes} value={mode} onValueChange={setMode} web={web} onWebChange={setWeb} />`, props: [["modes", "ReplyMode[]", "The everyday one first."], ["modes[].needsWeb", "boolean", "Keeps web search on for that mode."], ["web", "boolean", "Leave out when the model can’t search."]], rules: ["Say when a mode takes longer.", "To choose which model answers, use Model Picker."], examples: one("reply-options") },
      { slug: "connectors-menu", title: "Connectors Menu", description: "Which connected apps a message may use.", usage: `<ConnectorsMenu services={services} picked={picked} onPickedChange={setPicked} onConnect={signIn} />`, props: [["services", "ConnectorService[]", "Each has a label, a note and its apps."], ["picked", "string[]", "App ids for this message."], ["onConnect", "(serviceId, appId?) => void", "Opens the sign-in."]], rules: ["Nothing is ticked until the person ticks it."], examples: one("connectors-menu") },
      { slug: "item-group", title: "Item Group", description: "The person’s own items, shown inside a reply.", usage: `<ItemGroup title="Due today" open={{ label: "Open to-dos", href: "/todo" }}>
  <ItemRow title="Send the invoice" detail="Today" href="/todo/1" />
</ItemGroup>`, props: [["open", "{ label, href }", "The page they come from."], ["empty", "string", "Replaces the rows when there are none."], ["ItemRow before / after / below", "ReactNode", "A tick, a menu, an editor."]], rules: ["Up to about five rows. Say how many more there are in the note.", "For something that is not saved yet, use Draft Card."], examples: one("item-group") },
      { slug: "inline-editor", title: "Inline Editor", description: "Changes a message or a note where it stands.", usage: `<InlineEditor label="Edit your message" initial={text} saveLabel="Send again" enterSaves onSave={resend} onCancel={close} />`, props: [["onSave", "(text, title) => void | Promise", "Throw to say it failed. The text stays."], ["initialTitle", "string", "Adds a title box."], ["enterSaves", "boolean", "For chat: Enter saves, Shift + Enter adds a line."]], rules: ["For more than a title and some text, use Sheet."], examples: one("inline-editor") },
      { slug: "target-picker", title: "Target Picker", description: "Asks which item a change is meant for.", usage: `<TargetPicker targets={matches} picked={picked} onPickedChange={setPicked} />`, props: [["targets", "Target[] | null", "Null while they are being looked up."], ["multiple", "boolean", "Several at once, with “Select all”."], ["error", "string", "Shown in place of the list."]], rules: ["Use it inside a Draft Card when a request could mean more than one thing.", "Give each a hint that tells it apart."], examples: one("target-picker") },
      { slug: "sub-chats", title: "Sub Chats", description: "Links between a chat and the side conversations from it.", usage: `<MainChatLink title="Trip ideas" href="/chat/1" />
<SubChatLinks chats={chats} />`, props: [["SubChatLinks chats", "{ id, title, href }[]", "Shown under the answer they started from."]], examples: one("sub-chats") },
    ],
  },
];

export const components = groups.flatMap((g) => g.items);
