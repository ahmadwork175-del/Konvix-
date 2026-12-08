<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project conventions

Full design/theme spec lives in [project.md](project.md) — read it before touching styling, colors, or shared UI components.

- **Folder structure.** Reusable primitives (Button, Modal, RichTextEditor, ...) in `components/common/`; shared app pieces (Sidebar, Header, ...) in `components/shared/`; components used by only one page in `components/page/<page>/`. Redux lives in `store/` (`index.js`, `<feature>Slice.js`, `StoreProvider.jsx`); framework-agnostic utilities in `lib/`. Don't dump unrelated files into one flat bucket.
- **State = Redux Toolkit.** A feature slice per `store/<feature>Slice.js`. `StoreProvider` is mounted once in the dashboard layout, wrapped in `<Suspense fallback={null}>`, so state is shared across all dashboard routes. The Suspense wrapper is required because `configureStore` reads `Math.random()`, which this Next.js version's prerender rejects outside a Suspense boundary. Likewise, any client component reading a URL hook (`usePathname`, etc.) or `params` must sit inside a `<Suspense>` (see `PageTitle`, `ReviewButton`, the standalone review page).
- **Theme** is NOT Redux — it's a `ThemeProvider` context + `localStorage` ([components/shared/ThemeProvider.jsx](components/shared/ThemeProvider.jsx)), because it must wrap the sidebar/header (outside the Redux provider) and persist across reloads. Palettes live in `lib/themes.js`; the provider applies `--color-primary`/`--color-secondary` as inline CSS vars.
- **Research tags** are a `string[]`; tag de-dupe / match logic is in `lib/tags.js`. The standalone `/review/[id]` page lives OUTSIDE the `(dashboard)` group (no sidebar/header, opened in a new tab) and reads research from `localStorage` (mirrored there by `StoreProvider`), since a new tab can't see the in-memory Redux store.
- **Test every change before moving on.** After any code change, run it (`npm run dev` / `npm run build`) and verify the affected page/behavior actually works before starting the next change.
- **Write clean code.** Small, single-purpose components; no dead code or leftover scaffolding; consistent naming; reuse existing components/utilities instead of duplicating logic.
- **Theme:** primary `#2B2D42`, secondary `#8D99AE`, defined as CSS variables / Tailwind utilities in `app/globals.css` — never hardcode these hex values in components. Buttons and inputs are modular components with `rounded-md` corners (see `project.md`).
