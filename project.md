# Konvix — Project Guidelines

## Theme

### Colors

| Role | Hex | CSS variable | Tailwind utility |
|---|---|---|---|
| Primary | `#2B2D42` | `--color-primary` | `bg-primary`, `text-primary`, `border-primary` |
| Secondary | `#8D99AE` | `--color-secondary` | `bg-secondary`, `text-secondary`, `border-secondary` |

Defined once in [app/globals.css](app/globals.css) under `@theme inline` so Tailwind v4 generates the utility classes automatically. Never hardcode these hex values in components — always use the Tailwind utility or the CSS variable.

### Font

Default Next.js font stack (`Geist` / `Geist Mono`, loaded via `next/font/google` in [app/layout.js](app/layout.js)). Mapped to Tailwind's `font-sans` utility via `@theme inline` in `globals.css`. Use `font-sans` for body text, `font-mono` only for code/monospace content.

### Buttons & inputs

Every button and input is a **modular component** — never inline one-off markup:
- Built as its own component (e.g. `components/ui/Button.jsx`, `components/ui/Input.jsx`), not duplicated inline across pages.
- Base shape: a `div`/element with `rounded-md` (medium border radius) — no sharp corners, no fully-pill (`rounded-full`) buttons unless a variant explicitly calls for it.
- Variants (primary/secondary/outline, etc.) are props on the component, not copy-pasted className strings.

## Code organization

- **Folder structure**: group files by role, then by feature. Current layout:
  ```
  app/
    (landing)/        # route group — "/"
    (dashboard)/      # route group — dashboard shell + pages (sidebar/header)
    review/[id]/      # STANDALONE — outside the dashboard layout, opens in a new tab
  components/
    common/           # generic, reusable primitives (Button, Modal, TagsInput, RichTextEditor, ...)
    shared/           # shared app pieces (Sidebar, Header, ThemeProvider, ...)
    page/<page>/      # components used by ONLY one page (research/, report/, review/, settings/)
  store/              # Redux Toolkit: index.js (store), researchSlice.js, StoreProvider.jsx
  lib/                # framework-agnostic utilities (slugify.js, tags.js, themes.js)
  ```
  A component used by a single page lives in `components/page/<page>/`, not in `common`/`shared`. Reusable UI like `Button`, `Modal`, `RichTextEditor` lives in `components/common/`. Avoid a flat `components/` or `utils/` bucket holding everything unrelated.
- **State management**: Redux Toolkit. Each feature gets a slice in `store/<feature>Slice.js` (state + reducers + selectors). `StoreProvider` is a client component mounted **once in the dashboard layout** ([app/(dashboard)/layout.js](<app/(dashboard)/layout.js>)), wrapped in `<Suspense fallback={null}>` so Redux state is shared across all dashboard routes. The Suspense wrapper is required because `configureStore` reads `Math.random()`, which the strict Next.js prerender rejects outside a Suspense boundary. The store is in-memory; `StoreProvider` mirrors research items to `localStorage["konvix.research"]` so the standalone `/review/[id]` tab (which has no Redux) can read them.
- **Theme**: a `ThemeProvider` context + `localStorage` (NOT Redux — it wraps the sidebar/header, which sit outside the Redux provider, and must persist). 5 palettes in `lib/themes.js`; the provider sets `--color-primary`/`--color-secondary` as inline CSS vars so every `*-primary`/`*-secondary` utility re-colors. Change it on `/settings`.
- **Tags**: research items carry `tags: string[]`. De-dupe / match logic lives in `lib/tags.js` (`getUniqueTags`, `matchesTag`), not inline in components.
- **Test after every change** — before considering a change done, run the app (`npm run dev` / `npm run build`) and verify the affected screen/behavior actually works. Don't stack multiple unverified changes.
- **Clean code**: small, single-purpose components; no dead code; no leftover boilerplate from scaffolding; consistent naming; reuse existing components/utilities instead of duplicating logic.

See [AGENTS.md](AGENTS.md) for the enforced version of these rules.
