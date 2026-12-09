# AGENTS.md

## Commands

- Runtime: Node `24.22.1` (`.nvmrc`), npm. Run `npm install`, then copy `.env.example` to `.env`; `.env` is gitignored, so fresh clones have no `VITE_API_BASE_URL`.
- `npm run dev` — Vite dev server.
- `npm run build` — `tsc -b && vite build`.
- `npm run typecheck` — `tsc -b` (project references, not `tsc --noEmit`).
- `npm run lint` / `npm run lint:fix`, `npm run format` / `npm run format:check`.
- No test framework, test script, or CI workflows exist. Do not claim tests ran.
- Husky pre-commit runs `npx lint-staged` (ESLint fix + Prettier on staged files).
- The tree is currently not Prettier-clean (`format:check` fails on ~21 pre-existing files); run `npm run format` if you need it green.

## Architecture

- Entry: `src/main.tsx` -> `BrowserRouter` -> `Provider` (Chakra UI v3 `defaultSystem`) -> `App` -> `AppRoutes`.
- Routes live in `src/app/routes.ts`; pages are re-exported from `src/pages/index.ts`.
- `@/*` maps to `src/*` in both Vite and TypeScript; prefer it for cross-folder imports.
- Product/catalog requests live in `src/api` (axios instance + `VITE_API_BASE_URL`, currently `https://fakestoreapi.com`). Auth requests live in `src/services/auth`; keep that split.
- Fetching pattern: `useFetch` (`src/hooks/useFetch.ts`) returns `{ data, loading, error, refetch }`; `RequestStatus` and `ListRenderer` render loading/error/empty states.
- API types are inferred from Zod schemas in `src/schemas` and re-exported via `src/types`. `generalRequest` does not validate responses at runtime.
- SCSS: global styles are imported once in `main.tsx`; components use `style.module.scss`, pages use `styles.module.scss`. Theme is CSS variables selected by `data-theme` on `<html>` (`useTheme`, localStorage key `forma-theme`), not Chakra's theme system.
- i18n: English/Russian in `src/i18n/locales/*.json`; default `en`, fallback `ru`. Add every new key to both files.
- `src/stores` and `src/utils` are empty; Zustand is installed but unused.

## Gotchas

- `src/components/Сategories` starts with a Cyrillic `С` (U+0421), not ASCII `C`. Import the existing path (`@/components/Сategories`); creating `components/Categories` would make a duplicate.
- Header imports `src/components/LanguageSwitcher`; `src/components/ui/LanguageSwitcher` exists but is unused. Do not add a third variant.
- ESLint enforces max 150 lines per file, `simple-import-sort`, unused-import errors, and `react-refresh/only-export-components` as an error.
- TypeScript is strict with `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` (use `import type`), and `erasableSyntaxOnly` (no enums/namespaces/parameter properties).
- Prettier: no semicolons, single quotes, trailing commas, 80 columns.
- Some files import with explicit `.ts`/`.tsx` extensions; `allowImportingTsExtensions` permits this. Follow the local file's style.
- Request cancellation via `AbortController`/`signal` is intentionally not used for regular requests (team decision). Do not add it or flag its absence in reviews, even though the setup spec mentions it.
- Spec/plan PDFs are in `docs/` (no plain-text source).
