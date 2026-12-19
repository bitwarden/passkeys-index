# Passkeys Index

A community-maintained directory of sites, services, and tools that support passkeys, published at [passkeyindex.io](https://passkeyindex.io).

## Tech stack

- **Framework:** [Astro](https://astro.build) with MDX integration
- **Styling:** Tailwind CSS + PostCSS
- **Language:** TypeScript (strict config extending `astro/tsconfigs/strict`)
- **Package manager:** Bun (lockfile: `bun.lock`)
- **Node version:** v24 (see `.nvmrc`)

## Development

```bash
bun install
bun dev        # local dev server
bun run build      # production build (runs logo sanitization + astro check + astro build)
bun preview    # preview production build
```

The build script runs `scripts/sanitize-logos.mjs` before `astro check && astro build` to sanitize SVG logos.

## Project structure

- `src/pages/` — Astro pages (index + API routes)
- `src/components/` — UI components (Banner, SearchField, Tabs, TabPanel)
- `src/layout/` — Page layouts
- `src/utils/` — Utility functions
- `public/logos/` — SVG logos for passkey-supporting sites (optimized with SVGO)
- `public/tags/` — Badge SVGs for login/MFA feature tags
- `README.md` — The primary data source; markdown tables of passkey-supporting sites

## Key conventions

- **README.md is the data layer.** There is no database or CMS — the markdown tables in README.md are the canonical data source for the site.
- **SVG logos** must be optimized with SVGO using the project config: `npx svgo --config svgo.config.mjs public/logos/example.svg -o public/logos/example.svg`
- **Logo template:** All logos use a 20x20 viewBox with a rounded rect background (`public/logos/_placeholder.svg`).
- **Prettier** is configured with an SVG override (HTML parser with `htmlWhitespaceSensitivity: ignore`). Config is in `.prettierrc`.
- **Markdown rendering** uses `marked` with `isomorphic-dompurify` for XSS-safe HTML sanitization.
- **Environment:** Copy `.env.example` to `.env` — the only variable is `SITE_URL`.

## Linting

- **Prettier** checks formatting on `*.md`, `*.json`, `*.json5`, `*.yml`, `*.yaml`
- **CSpell** spell-checks `*.md` files (config in `.cspell.json`)
- Both run in CI via `.github/workflows/lint.yml` and locally via the pre-commit hook in `.githooks/pre-commit`
- Enable the hook: `git config set --local include.path "../.gitconfig"`

## Contributing

New entries go into the appropriate table in `README.md`. See `CONTRIBUTING.md` for entry guidelines, logo requirements, and PR expectations. One entry (or one related batch) per PR.
