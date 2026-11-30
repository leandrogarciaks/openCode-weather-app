# AGENTS.md

## Project

Weather CLI app (course exercise). Goal and API flow are in `README.md` (Spanish):
prompt for a city → geocoding API → OpenMeteo forecast API → interactive menu
(default city, saved cities, °C settings). The repo is still at the `bun init`
scaffold — `index.ts` is the single entrypoint and currently only logs "Hello via Bun!".

## Toolchain

- **Bun, not Node/npm.** Follow `bun-instructions.md` for all commands:
  - Run: `bun index.ts` (use `bun --hot` for reload)
  - Install: `bun install`
  - Typecheck: `bun run typecheck` (script = `bun check`; `bun check <file>` for one file)
  - Test: `bun test` (no tests exist yet)
- No linter, formatter, CI, or build config — don't invent one unless asked.
- Bun auto-loads `.env`; never add dotenv.

## TypeScript

`tsconfig.json` is strict with a few flags that trip people up:

- `noUncheckedIndexedAccess: true` — array/record indexing yields `T | undefined`.
- `verbatimModuleSyntax: true` — use `import type` for type-only imports.
- `allowImportingTsExtensions: true` + `noEmit` — imports include the `.ts` extension.
- Target/module: ESNext / Preserve, `moduleResolution: bundler`, `types: ["bun"]`.

## Gotchas

- Goal is to ship an **executable binary** (see README) — keep it a plain Bun CLI,
  no web server/framework unless requested. `Bun.serve`/HTML imports in
  `bun-instructions.md` are reference material, not this project's plan.
- External APIs: no API key needed (OpenMeteo is keyless); two-step request order
  matters — geocoding first to get lat/lon, then forecast.
- Puedes usar `@bun-instructions.md` para obtener instrucciones de Bun.