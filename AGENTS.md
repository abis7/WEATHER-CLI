# AGENTS.md

## Stack
- Bun 1.3.x + TypeScript (ESM, `"module": "index.ts"`). Use Bun, not Node/npm/pnpm/yarn/vitest/jest. See `bun-instructions.md` for the full Bun convention list (e.g. `Bun.file` over `node:fs`, `bun:sqlite` over `better-sqlite3`, `Bun.$`, built-in `.env` loading — do not add `dotenv`).
- Weather data from Open-Meteo. No API key and no `.env` variable are required for the API.

## Commands
- Install: `bun install`
- Run: `bun index.ts` (or `bun --hot index.ts` while iterating)
- Typecheck: `bun x tsc --noEmit` — `tsconfig.json` has `noEmit: true`, strict mode, `noUncheckedIndexedAccess`, `noImplicitOverride`, `verbatimModuleSyntax: true` (use `import type` for type-only imports), and `allowImportingTsExtensions: true` (preserve `.ts` extensions in import paths).
- Test: `bun test` (matches `*.test.ts`; none exist yet)
- Binary build: `bun build --compile index.ts --outfile weather-cli` — README's stated end goal is a standalone executable; `out/` and `dist/` are gitignored.
- puedes usar @bun-instructions.md como referencia para las instrucciones de bun

## App shape (per README)
- Interactive Spanish console menu (default city, all cities, add, delete, settings/°C, quit). User-facing strings should be in Spanish.
- Two-step Open-Meteo flow per request:
  1. Geocoding: `https://geocoding-api.open-meteo.com/v1/search?name=<city>&count=1&language=es&format=json`
  2. Forecast: `https://api.open-meteo.com/v1/forecast?latitude=..&longitude=..&current=temperature_2m`
- Persist a default city plus a list of additional cities (storage choice is open — `bun:sqlite` or a JSON file).

## Repo state
- `index.ts` is still a scaffold (`console.log("Hello via Bun!")`); features are not yet implemented.
- Single `master` branch, no git remote configured — there is no PR/release flow to follow.

