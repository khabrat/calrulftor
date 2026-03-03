# AGENTS.md

## Cursor Cloud specific instructions

This is a client-only React 19 + TypeScript + Vite 7 calorie calculator SPA. No backend, no database, no Docker required.

### Running

- **Dev server**: `npm run dev` (Vite, default port 5173)
- **Build**: `npm run build` (TypeScript check + Vite production build → `dist/`)
- **Lint**: `npm run lint` (ESLint)
- See `package.json` scripts for all available commands including WordPress plugin build (`build:wp`, `plugin:zip`).

### Notes

- The product database is fully static and hardcoded in `src/data/productsDb.ts` (~100 Russian food items). No external API calls.
- `npm run lint` exits with errors due to pre-existing lint issues (`react-hooks/set-state-in-effect` in `ProductSelect.tsx`, `no-empty` in `ThemeContext.tsx`). These are known and not blocking.
- The lockfile is `package-lock.json` — use `npm` (not yarn/pnpm).
