# AGENTS.md

## Project

Weather CLI app (course exercise). The app is **already implemented** — do not replace
`src/index.ts` with a stub. Product goal and API flow are in `README.md` (Spanish):
prompt for a city → geocoding API → OpenMeteo forecast API → interactive menu
(default city, saved cities, °C/°F setting).

Code map (layered `src/`):

- `src/index.ts` — entrypoint: `await main()`, persistent menu loop (options 1/2/3/4/5/8/9), dispatches to actions.
- `src/actions/` — user actions: `getWeather.ts`, `addCity.ts`, `removeCity.ts`, `setDefaultCity.ts`, `listCities.ts`, `toggleUnit.ts`, `persist.ts` (wraps `saveData()`).
- `src/presentation/` — CLI interaction: `menu.ts` (render and selection), `output.ts`, `input.ts` (`readInput()` wraps `prompt()`, returns `null` on EOF).
- `src/storage/` — local data: `data.ts` (`loadData()` / `saveData()`, validated JSON, `defaultData()` fallback), `citiesStorage.ts`, `settingsStorage.ts`.
- `src/types/` — `City.ts`, `Weather.ts`, `MenuOption.ts`, `AppData.ts` (`TemperatureUnit`, `Settings`, `AppData`).
- `src/api/` — `geocoding.ts` (`searchCities()`) and `weather.ts` (`getCurrentTemperature()`); validate API JSON at runtime.
- `src/utils/` — `constants.ts` (API URLs, `SEARCH_COUNT = 5`, `DATA_FILE` under `~/.weather-cli/`), `format.ts`, `colors.ts` (`paint()` with ANSI codes, honors `NO_COLOR`, `FORCE_COLOR` and TTY detection).
- Tests are colocated with their modules under `api/`, `presentation/`, `utils/` and `storage/`.

## Toolchain

- **Bun, not Node/npm.** `bun-instructions.md` is Bun reference material:
  - Run: `bun start` or `bun src/index.ts` (`bun run dev` uses `--watch`)
  - Install: `bun install`
  - Typecheck: `bun run typecheck` (script = `bun check`; `bun check <file>` for one file)
  - Test: `bun test` — `src/api/*.test.ts` (mocks `globalThis.fetch`), `src/presentation/*.test.ts`, `src/utils/*.test.ts`, `src/storage/data.test.ts`.
  - Build: `bun run build` → `bun build --compile --outfile weather src/index.ts`, produces `./weather`.
- No linter, formatter, or CI config — don't invent one unless asked.
- Bun auto-loads `.env`; never add dotenv.

## TypeScript

`tsconfig.json` is strict with a few flags that trip people up:

- `noUncheckedIndexedAccess: true` — array/record indexing yields `T | undefined` (see `?? null` in `src/presentation/input.ts`).
- `verbatimModuleSyntax: true` — use `import type` for type-only imports.
- `allowImportingTsExtensions: true` + `noEmit` — imports include the `.ts` extension.
- Target/module: ESNext / Preserve, `moduleResolution: bundler`, `types: ["bun"]`.

## Rules / gotchas

- Keep it a plain Bun CLI. `Bun.serve`/HTML imports in `bun-instructions.md` are reference only — no web server or framework unless asked.
- Binary is already implemented (`bun run build` → `./weather`); the compiled binary also reads/writes `~/.weather-cli/data.json`.
- External APIs need no key. Order matters: geocoding first for lat/lon, then forecast. `SEARCH_COUNT = 5` in `src/utils/constants.ts`; results are selectable.
- Send `temperature_unit` to the forecast API from `data.settings.unit` (`celsius` | `fahrenheit`, default `celsius`).
- Persist via `persist()` in `src/actions/persist.ts` (wraps `saveData()`) after every mutation; treat `readInput()` returning `null` as a clean exit.
- `ideas-revision.md` is the human review checklist (pending: 7-day forecast, loading state, scalability, storage tests). Its data path `~/.config/weather-cli/` is wrong — trust `src/utils/constants.ts` (`~/.weather-cli/`).
- Puedes usar `@bun-instructions.md` para obtener instrucciones de Bun.

## Mantenimiento de AGENTS.md

- Mantener este archivo actualizado durante todo el desarrollo.
- Antes de realizar cambios importantes en la arquitectura, estructura de carpetas, dependencias o convenciones del proyecto, revisar si las instrucciones actuales siguen siendo correctas.
- Cuando se incorpore una nueva tecnología, herramienta, librería o patrón de desarrollo, actualizar este archivo si corresponde.
- Cuando se modifique la estructura del proyecto, reflejar los cambios en la documentación.
- Eliminar instrucciones obsoletas o que ya no representen el estado actual del proyecto.
- No duplicar información innecesariamente.
- Mantener la documentación breve, clara y organizada.
- No modificar información que siga siendo válida.
- Actualizar AGENTS.md como parte de la tarea, sin esperar a que el usuario lo solicite.
