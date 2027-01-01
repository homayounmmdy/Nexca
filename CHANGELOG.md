# Changelog

All notable changes to Nexca are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## Unreleased

### Documentation

- README: badges, table of contents, tech stack, testing and CI, troubleshooting and credits
  sections; documented the legacy `NEXT_PUBLIC_*` login fallback.
- New READMEs for every package (`config`, `marketing-pages`, `templates`, `ui`) and fuller
  READMEs for the `admin` and `marketing` apps.
- Rewrote CONTRIBUTING.md for the current monorepo, and retitled COMMIT_GUIDELINES.md.
- Added SECURITY.md, issue templates and a pull request template.

## 4.0.0 - 2027-01-01

### Highlights

- **New Nexca theme**: indigo `nexca` (light) and `nexca-dark` themes on Tailwind CSS 4 and
  daisyUI 5, now the default, with the dark theme following the OS preference.
- **Glass header**: glassmorphism header with pill navigation links and a new mobile menu.
- **Unified landing page**: every landing section shares one indigo design and common
  section components.
- **Maps rebuilt on `svg-world-maps`**: new world map and dynamic country pages
  (`/maps/[code]`) covering 210 countries. Country data is stored as static JSON, loaded on
  demand, and listed in the sitemap. The hand-written SVG maps and old country routes are gone.

### Changed

- Upgraded to Next.js 16.5.3 and applied `npm audit` fixes.
- Admin login is now verified on the server (Server Action) against `ADMIN_USERNAME` /
  `ADMIN_PASSWORD`. The master editor key moved to the server too (`MASTER_EDITOR_KEY`).
  Demo credentials are only shown when `SHOW_DEMO_CREDENTIALS=true`.
- All workspaces are versioned together as 4.0.0, and internal `@nexca/*` dependencies point
  to `^4.0.0`.
- Node.js 20.9+ is now required (Next.js 16 requirement).

### Removed

- Dead code and stale build artifacts.
- About 225 accidental transitive packages from the root `package.json`; the root now holds
  only repo tooling.
- Unused admin dependencies: `@hookform/resolvers`, `react-hook-form`, `delay`, `formidable`,
  `@types/formidable`, `mongodb` (mongoose ships its own driver), `next-pwa`, `vercel`.
- The admin app's unconfigured Storybook setup and its stories (`packages/ui` and
  `packages/templates` keep their Storybook).

### Fixed

- Added the missing `@tiptap/extension-code-block` and `@tiptap/extension-horizontal-rule`
  dependencies, and the missing `react-router` dependency of the marketing site.
- `npm test` works again: committed Vitest config for the admin app, a single shared React
  copy, `svg-world-maps` inlined for tests, and the API route tests updated for Vitest 4.
- `npm run lint` passes: `any` types replaced with real types, `@ts-ignore` removed.
- Removed the hard-coded default login credentials; the legacy `NEXT_PUBLIC_*` names are now
  checked only on the server.

### Upgrade notes

- Replace `NEXT_PUBLIC_USERNAME` / `NEXT_PUBLIC_PASSWORD` with `ADMIN_USERNAME` /
  `ADMIN_PASSWORD`, and `NEXT_PUBLIC_MASTER_EDITOR_KEY` with `MASTER_EDITOR_KEY`.
  There is no built-in fallback password any more: login stays disabled until the variables
  are set. See `.env.example`.
- For a smooth upgrade, the legacy `NEXT_PUBLIC_*` names are still read on the server as a
  fallback, but they end up in the browser bundle, so switch to the new names soon.
