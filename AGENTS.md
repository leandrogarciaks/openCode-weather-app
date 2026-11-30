# AGENTS.md

## Project

Weather CLI app (course exercise). The app is **already implemented** — do not replace
`index.ts` with a stub. Product goal and API flow are in `README.md` (Spanish):
prompt for a city → geocoding API → OpenMeteo forecast API → interactive menu
(default city, saved cities, °C/°F setting).

Code map:

- `index.ts` — entrypoint: `await main()`, persistent menu loop (options 1/2/3/4/5/8/9), delegates to `src/`.
- `src/config.ts` — API URLs, `SEARCH_COUNT = 5`, `DATA_FILE` under `~/.weather-cli/`.
- `src/types.ts` — `City`, `Settings`, `TemperatureUnit`, `AppData`.
- `src/api.ts` — `searchCities()` and `getCurrentTemperature()`; validates API JSON at runtime.
- `src/storage.ts` — `loadData()` / `saveData()`; validated JSON, falls back to `defaultData()` on bad data.
- `src/ui.ts` — menu and output helpers, `readInput()` wraps `prompt()` (returns `null` on EOF).
- `src/colors.ts` — `paint()` with ANSI codes; honors `NO_COLOR`, `FORCE_COLOR` and TTY detection.
- `src/*.test.ts` — tests, colocated with the module under test.

## Toolchain

- **Bun, not Node/npm.** `bun-instructions.md` is Bun reference material:
  - Run: `bun start` or `bun index.ts` (`bun run dev` uses `--watch`)
  - Install: `bun install`
  - Typecheck: `bun run typecheck` (script = `bun check`; `bun check <file>` for one file)
  - Test: `bun test` — `src/api.test.ts` (mocks `globalThis.fetch`), `src/ui.test.ts`, `src/colors.test.ts`. There is no `storage.test.ts` yet.
  - Build: `bun run build` → `bun build --compile --outfile weather index.ts`, produces `./weather`.
- No linter, formatter, or CI config — don't invent one unless asked.
- Bun auto-loads `.env`; never add dotenv.

## TypeScript

`tsconfig.json` is strict with a few flags that trip people up:

- `noUncheckedIndexedAccess: true` — array/record indexing yields `T | undefined` (see `?? null` in `index.ts`).
- `verbatimModuleSyntax: true` — use `import type` for type-only imports.
- `allowImportingTsExtensions: true` + `noEmit` — imports include the `.ts` extension.
- Target/module: ESNext / Preserve, `moduleResolution: bundler`, `types: ["bun"]`.

## Rules / gotchas

- Keep it a plain Bun CLI. `Bun.serve`/HTML imports in `bun-instructions.md` are reference only — no web server or framework unless asked.
- Binary is already implemented (`bun run build` → `./weather`); the compiled binary also reads/writes `~/.weather-cli/data.json`.
- External APIs need no key. Order matters: geocoding first for lat/lon, then forecast. `SEARCH_COUNT = 5` in `src/config.ts`; results are selectable.
- Send `temperature_unit` to the forecast API from `data.settings.unit` (`celsius` | `fahrenheit`, default `celsius`).
- Persist with `saveData()` after every mutation; treat `readInput()` returning `null` as a clean exit.
- `ideas-revision.md` is the human review checklist (pending: 7-day forecast, loading state, scalability, storage tests). Its data path `~/.config/weather-cli/` is wrong — trust `src/config.ts` (`~/.weather-cli/`).
- Puedes usar `@bun-instructions.md` para obtener instrucciones de Bun.
