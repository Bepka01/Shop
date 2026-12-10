# AGENTS.md

## Commands

- Runtime: Node `24.22.1` (`.nvmrc`), npm. Run `npm install`, then copy `.env.example` to `.env`; `.env` is gitignored, so fresh clones have no `VITE_API_BASE_URL`.
- `npm run dev` — Vite dev server.
- `npm run build` — `tsc -b && vite build`.
- `npm run typecheck` — `tsc -b` (project references, not `tsc --noEmit`).
- `npm run lint` / `npm run lint:fix`, `npm run format` / `npm run format:check`.
- No test framework, test script, or CI workflows exist. Do not claim tests ran.
- Husky pre-commit runs `npx lint-staged` (ESLint fix + Prettier on staged files).
- `format:check` currently passes; keep it green (`npm run format`).

## Architecture

- Entry: `src/main.tsx` -> `BrowserRouter` -> `App` -> `AppRoutes` (no UI-provider wrapper; Chakra was removed).
- Routes live in `src/app/routes.ts`; pages are re-exported from `src/pages/index.ts`.
- `@/*` maps to `src/*` in both Vite and TypeScript; prefer it for cross-folder imports.
- Product/catalog requests live in `src/api` (axios instance + `VITE_API_BASE_URL`, currently `https://fakestoreapi.com`). Auth requests live in `src/services/auth`; keep that split.
- Fetching pattern: `useFetch` (`src/hooks/useFetch.ts`) returns `{ data, loading, error, refetch }`; `RequestBoundary` composes `RequestStatus` (loading/error + retry) and `ListRenderer` (empty/list) for pages.
- API types are inferred from Zod schemas in `src/schemas` and re-exported via `src/types`. `generalRequest` does not validate responses at runtime.
- SCSS: global styles are imported once in `main.tsx`; components use `style.module.scss`, pages use `styles.module.scss`. Theme is CSS variables selected by `data-theme` on `<html>` (`useTheme`, localStorage key `forma-theme`); tokens live in `src/styles/theme.scss`.
- i18n: English/Russian in `src/i18n/locales/*.json`; default `en`, fallback `ru`. Add every new key to both files.
- `src/stores` and `src/utils` are empty placeholders (`.gitkeep`); no state manager is installed (Zustand is not a dependency).

## Gotchas

- `src/components/Сategories` starts with a Cyrillic `С` (U+0421), not ASCII `C`. Import the existing path (`@/components/Сategories`); creating `components/Categories` would make a duplicate.
- `LanguageSwitcher` lives at `src/components/LanguageSwitcher` (imported by Header). Do not create a `ui/` duplicate.
- ESLint enforces max 150 lines per file, `simple-import-sort`, unused-import errors, and `react-refresh/only-export-components` as an error.
- TypeScript is strict with `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` (use `import type`), and `erasableSyntaxOnly` (no enums/namespaces/parameter properties).
- Prettier: no semicolons, single quotes, trailing commas, 80 columns.
- Some files import with explicit `.ts`/`.tsx` extensions; `allowImportingTsExtensions` permits this. Follow the local file's style.
- Request cancellation via `AbortController`/`signal` is intentionally not used for regular requests (team decision). Do not add it or flag its absence in reviews, even though the setup spec mentions it.
- Spec/plan PDFs are in `docs/` (no plain-text source).
