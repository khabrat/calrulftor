# AGENTS.md

## Cursor Cloud specific instructions

This is a client-side-only React + TypeScript + Vite calorie calculator app. There is no backend, no database, and no external API dependencies.

### Quick reference

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (Vite on port 5173) |
| Lint | `npm run lint` |
| Build | `npm run build` (TypeScript check + Vite build → `dist/`) |
| Preview prod build | `npm run preview` |
| WordPress build | `npm run build:wp` |

### Notes

- The project uses **npm** (lockfile: `package-lock.json`). Do not use pnpm or yarn.
- `npm run lint` has 7 pre-existing ESLint errors (React hooks `set-state-in-effect`, empty catch blocks, `react-refresh/only-export-components`). These are in the existing code and should not block development.
- The dev server binds to `localhost:5173` by default. Use `--host 0.0.0.0` to expose it on all interfaces.
- All product data is hardcoded in `src/data/productsDb.ts` — no network calls needed.
- The WordPress plugin in `wordpress-plugin/` is optional and only relevant when testing WP integration.
