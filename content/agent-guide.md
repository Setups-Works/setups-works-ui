# Building with Setups Works UI

Setups Works UI is the design language and React component set behind every Setups Works product. Components are copied into the project with the shadcn CLI, so their source is in `components/ui` and can be read and changed.

## Before you write UI

1. Read `components.json` and look in `components/ui` to see what the project already has.
2. If a component is missing, add it. Do not write your own version of something the registry has.
3. Read that component's page as Markdown before using it. It has the props, the rules and a working example.

## Adding things

```bash
npx shadcn@latest add {{SITE}}/r/<name>.json
```

With the registry named in `components.json`, the short form works too:

```json
{ "registries": { "@setupsworks": "{{SITE}}/r/{name}.json" } }
```

```bash
npx shadcn@latest add @setupsworks/<name>
```

- Everything there is, with links: `{{SITE}}/llms.txt`
- One component: `{{SITE}}/docs/components/<name>.md`
- One block (a whole screen): `{{SITE}}/blocks/<name>.md`
- The registry index: `{{SITE}}/r/registry.json`

When someone asks for a whole screen, look for a block first and change it, rather than starting from nothing.

## Colour and type

- Use the token names only: `bg-paper`, `bg-side`, `bg-raised`, `bg-sunken`, `text-ink`, `text-ink-2`, `text-ink-3`, `border-line`, `bg-hover`, `text-critical`, `text-success`, `text-warning`. No hex values and no Tailwind palette such as `bg-gray-100`, `bg-white` or `text-black`.
- `text-ink-4` is for placeholders and decoration. Text people need to read is `text-ink-3` or darker.
- `accent` is for progress, selection and small marks. The main button is ink, not accent.
- Tags use `<Badge tint="…">`. Status always has words or an icon as well as colour.
- Charts use `chart-1`, `chart-2` and `chart-3`, in that order.
- Text is never smaller than 11px. `font-brand` is for the product's name and nothing else. Figures in columns use `tabular-nums` or `font-mono`.

## Shape and depth

- Radii: `rounded-xs` 4, `rounded-tab` 6, `rounded-ctl` 8 (controls), `rounded-tile` 10, `rounded-card` 12, `rounded-dlg` 16, `rounded-pill`. Not `rounded-md` or `rounded-lg`.
- Surfaces are flat with a hairline: `shadow-[inset_0_0_0_1px_var(--line)]`. Only floating layers cast a shadow, with `shadow-pop`.
- No gradients, glow, glass or decorative animation.

## Behaviour

- One default `<Button>` in a view. The others are `outline` or `ghost`.
- A button names its action: "Save bill", not "Submit". An icon button has an `aria-label`.
- Never call the browser's `alert`, `confirm` or `prompt`. Use `useConfirm` and `toast`.
- Ask with a confirm dialog before anything that can't be undone, or offer Undo in a toast.
- Every control has a label: wrap it in `<Field label="…">` or give it an `aria-label`.
- Dates use `<DatePicker>`, not `type="date"`.
- Money and dates go through `lib/format`: `formatMoney("1234.50")` gives ₹1,234.50 and takes a string, `formatDate("2026-12-22")` gives 22 Dec 2026.
- Lists have an empty state, a loading state and an error state.
- Everything works from the keyboard and at 375px wide.

## Words

- Sentence case everywhere, headings and buttons included. No exclamation marks and no emoji.
- Plain and short. An error says what happened and what to do next: "Couldn't save. Check your connection."
- Curly quotes and apostrophes in text people read.

## Check your work

- No hex colours, no `rounded-md`, `rounded-lg`, `shadow-md` or `bg-white` in the files you changed.
- The page is right in light and dark, and at 375px.
- You can reach and use every control with the keyboard, and see where the focus is.
