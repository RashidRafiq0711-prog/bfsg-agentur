# Quick Fixes Applied

- Renamed `vite.config..ts` to `vite.config.ts`.
- Removed macOS archive metadata folder `__MACOSX` from the ZIP.
- Left your existing structure intact (including `/client` and `server/` if present).

## Run Locally

```bash
# install
pnpm install || yarn || npm install

# dev
pnpm dev || yarn dev || npm run dev

# build
pnpm build || yarn build || npm run build

# preview (optional)
pnpm preview || yarn preview || npm run preview
```

If `pnpm`/`yarn` are not installed, use `npm` commands.

## Notes

- GitHub web upload prefers a clean root with `package.json`, `tsconfig.json`, and `vite.config.ts`. This archive now includes that.
- If the GitHub mobile/web UI refuses folder uploads from iOS, open github.com in Safari (desktop mode) or upload the single `.zip` and then use "Add file" → "Upload files" from a desktop later.
- Your `package.json` includes `esbuild` bundling for `server/index.ts`. Ensure Node 18+ on deploy.