<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg">
  <img src=".github/assets/logo-light.svg" alt="Setups Works UI" height="56">
</picture>

### Paper, ink and the parts we build with

The design language and React components behind [Setups Works](https://setups.works) products.<br>
Add them with the shadcn CLI, or copy the source and make it yours.

[**Website**](https://ui.setups.works) &nbsp;·&nbsp; [Components](https://ui.setups.works/docs/components) &nbsp;·&nbsp; [Blocks](https://ui.setups.works/blocks) &nbsp;·&nbsp; [Playground](https://ui.setups.works/playground) &nbsp;·&nbsp; [Report a bug](https://github.com/Setups-Works/setups-works-ui/issues/new)

![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-2f6fd0.svg)
![React 19](https://img.shields.io/badge/React-19-242424)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-242424)
![TypeScript](https://img.shields.io/badge/TypeScript-7-242424)

<img src=".github/assets/home.jpg" alt="The Setups Works UI home page, with a progress ring, quick add, a chart and a command menu" width="100%">

</div>

> [!NOTE]
> `ui.setups.works` is not live yet. Until it is, [run the site yourself](#run-the-site) and use `http://localhost:3100` in its place.

## What’s in it

- **66 components**, built on [Radix](https://www.radix-ui.com) and [shadcn/ui](https://ui.shadcn.com): the everyday ones, plus quick add, week strip, day chart, barcode, money and date formats, and assistant chat.
- **14 blocks**: whole screens such as a task planner, a journal, an assistant, a shop counter and a sales dashboard.
- **A playground** to edit any example in the browser and see it change.
- **Made for coding agents**: every page as Markdown, an `llms.txt`, an installable skill and prompts you can copy.
- **Light and dark**, seven accents, keyboard support, and one file that holds every colour.

The components come from two products we run: [Naazhi](https://github.com/Setups-Works/Naazhi), a personal workspace, and [MENO](https://github.com/Setups-Works/medical-erp), a pharmacy ERP.

## Use it in your project

You need React 19 and Tailwind CSS 4.

**1.** Set up shadcn, if you haven’t:

```bash
npx shadcn@latest init
```

**2.** Name the registry in `components.json`:

```json
{
  "registries": {
    "@setupsworks": "https://ui.setups.works/r/{name}.json"
  }
}
```

**3.** Add the theme and a component:

```bash
npx shadcn@latest add @setupsworks/theme @setupsworks/button
```

```tsx
import { Button } from "@/components/ui/button";

export default function Page() {
  return <Button>Save bill</Button>;
}
```

The [installation page](https://ui.setups.works/docs/installation) covers the stylesheet and fonts.

### With a coding agent

Add the skill, and Claude Code, Cursor or Codex will follow the design rules:

```bash
npx shadcn@latest add @setupsworks/agent-skill
```

Every install box on the site also has a **Copy prompt** button.

## Run the site

```bash
git clone https://github.com/Setups-Works/setups-works-ui.git
cd setups-works-ui
npm install
npm run dev
```

Then open http://localhost:3100.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site on port 3100 |
| `npm run build` | Builds it for production |
| `npm run typecheck` | Checks the types |
| `npm run check:design` | Finds stray colours, shadows, radii and small text |
| `npm run icons` | Redraws the tab and phone icons from `lib/brand.ts` |

| Folder | What it holds |
|---|---|
| `components/ui/` | The components. The docs and the registry both read these files |
| `components/blocks/` | Whole screens |
| `styles/` | `tokens.css` (every colour) and `theme.css` (their Tailwind names) |
| `examples/` | One live example per file, shown in the docs with its source |
| `content/` | What the docs say, and the guide that agents read |
| `app/`, `components/site/` | The website |

A production build uses `https://ui.setups.works` in its registry links. Set `NEXT_PUBLIC_SITE_URL` to serve it from another address.

## Add a component

1. Write `components/ui/<name>.tsx`, importing with `@/`.
2. Write `examples/<name>-demo.tsx` with a default export.
3. Add an entry to `content/components.ts`.
4. Run `npm run typecheck` and `npm run check:design`.

Its docs page, search entry, playground sample, Markdown page and registry file all follow from that.

## License

[AGPL-3.0](LICENSE). Some components come from Naazhi, which uses the same licence. If you use them in something you share or run as a service, read what it asks of you first.

<div align="center"><br>Made by <a href="https://setups.works">Setups Works</a></div>
