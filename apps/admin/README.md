# Nexca admin

The Next.js 16 (App Router) app of [Nexca](../../README.md): the public news site, the
news templates, interactive country maps, the admin panel and the REST API that backs
them (MongoDB through mongoose).

Environment setup lives in the root README
([Getting started](../../README.md#getting-started),
[Environment variables](../../README.md#environment-variables)) and in
[`.env.example`](../../.env.example). Copy it to `apps/admin/.env.local`:

```bash
# from the repository root
cp .env.example apps/admin/.env.local
npm run dev:admin
```

## Routes

Route groups in parentheses (`(features)`, `(pages)`) do not appear in the URL.

### Public pages

| Route                                  | Description                                            |
| -------------------------------------- | ------------------------------------------------------ |
| `/`                                    | Landing page (`(features)/(landing page)`)             |
| `/about`                               | About page                                             |
| `/contacts`                            | Contact page and form                                  |
| `/privacy_policy`                      | Privacy policy, rendered from `@nexca/marketing-pages` |
| `/posts/[id]` and `/posts/[id]/[slug]` | Single post                                            |
| `/services/[id]`                       | Posts of one service                                   |
| `/feed`                                | Infinite-scroll post feed                              |
| `/release`                             | Release timeline                                       |
| any other path                         | Not-found page (`(pages)/[...not_found]`)              |

### Templates

| Route                  | Description           |
| ---------------------- | --------------------- |
| `/templates`           | Template gallery      |
| `/templates/default`   | Default news template |
| `/templates/bank-news` | Bank news template    |
| `/templates/ai-hub`    | AI hub template       |
| `/templates/chronicle` | Chronicle template    |
| `/templates/music`     | Music template        |

### Maps

| Route          | Description                                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `/maps`        | Country list and world map                                                                                                     |
| `/maps/[code]` | Map of one country; pages are pre-rendered with `generateStaticParams` from `maps/data/catalog.json`, unknown codes return 404 |

### Login and admin panel

| Route                                                                   | Description                                                                    |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `/login`                                                                | Admin login (credentials checked on the server, see `src/util/AuthActions.ts`) |
| `/admin`                                                                | Dashboard                                                                      |
| `/admin/posts`, `/admin/posts/[id]`                                     | Post list and editor                                                           |
| `/admin/posts/[id]/categories`, `/comments`, `/live`                    | Post categories, comments and live view                                        |
| `/admin/services`, `/admin/services/[id]`, `/admin/services/posts/[id]` | Services                                                                       |
| `/admin/sections`, `/admin/sections/[id]`                               | Sections                                                                       |
| `/admin/textadv`, `/admin/textadv/[id]`                                 | Text ads                                                                       |
| `/admin/adv/img`, `/admin/adv/img/[img]`                                | Image ads                                                                      |
| `/admin/release`, `/admin/release/[id]`                                 | Release notes                                                                  |
| `/admin/maps`, `/admin/maps/[id]`                                       | Map entries                                                                    |
| `/admin/contacts`, `/admin/emails`                                      | Contact messages and newsletter emails                                         |
| `/admin/master`                                                         | Master editor page (uses `MASTER_EDITOR_KEY`)                                  |
| `/admin/settings`, `/admin/settings/themes`                             | Settings and theme picker                                                      |
| `/admin/help` and `/admin/help/{contacts,sections,services,textadv}`    | Help pages                                                                     |

The admin layout redirects to `/login` on the client when no login flag is found in
`localStorage` (`admin/hooks/useCheckLogin.tsx`).

### API routes (`src/app/api`)

| Route                                                                                                                                             | Methods          |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `/api/posts`                                                                                                                                      | GET, POST        |
| `/api/posts/[id]`                                                                                                                                 | GET, PUT, DELETE |
| `/api/posts/services/[id]`                                                                                                                        | GET              |
| `/api/posts/templates/[id]`                                                                                                                       | GET              |
| `/api/services`, `/api/sections`, `/api/textadv`, `/api/adv/img`, `/api/release`, `/api/maps`, `/api/comments`                                    | GET, POST        |
| `/api/services/[id]`, `/api/sections/[id]`, `/api/textadv/[id]`, `/api/adv/img/[id]`, `/api/release/[id]`, `/api/maps/[id]`, `/api/comments/[id]` | GET, PUT, DELETE |
| `/api/contacts`, `/api/emails`                                                                                                                    | GET, POST        |
| `/api/contacts/[id]`, `/api/emails/[id]`                                                                                                          | DELETE           |

The app also generates `robots.txt` (`robots.ts`), `sitemap.xml` (`sitemap.ts`) and a web
app manifest (`manifest.json`).

## Folder layout

```text
src/
  app/          App Router: (features), (pages), api, root layout, robots, sitemap
  cash/         Sample data served when NEXT_PUBLIC_STATUS is "dev"
  components/   Shared components (atoms, molecules, organisms, posts, ads, shared)
  config/       Constants, API URLs, menus, routes, themes, maps and template config
  hooks/        Data hooks (useFetch, useSinglePost, useGetLatestPosts, ...)
  models/       Mongoose connection and models
  providers/    React Query, theme and online-status providers
  tests/        Vitest setup and mocks
  types/        Shared TypeScript types
  util/         Helpers, including the login Server Actions
scripts/
  sync-map-data.mjs   Downloads country map data into public/maps/data
```

## Scripts

Run from `apps/admin`, or from the root with `--workspace=apps/admin`.

| Script      | Command                          | Description                                                                          |
| ----------- | -------------------------------- | ------------------------------------------------------------------------------------ |
| `dev`       | `next dev`                       | Development server (root: `npm run dev:admin`)                                       |
| `build`     | `next build`                     | Production build                                                                     |
| `start`     | `next start`                     | Serve the production build                                                           |
| `lint`      | `eslint`                         | Lint                                                                                 |
| `test`      | `vitest --run`                   | Run tests once                                                                       |
| `test:ui`   | `vitest --ui`                    | Vitest UI                                                                            |
| `coverage`  | `vitest run --coverage`          | Tests with coverage                                                                  |
| `sync-maps` | `node scripts/sync-map-data.mjs` | Regenerate `public/maps/data/*.json` and `src/app/(features)/maps/data/catalog.json` |

## Shared packages

[`@nexca/config`](../../packages/config/README.md),
[`@nexca/ui`](../../packages/ui/README.md),
[`@nexca/templates`](../../packages/templates/README.md),
[`@nexca/marketing-pages`](../../packages/marketing-pages/README.md).

## Map data credit

Country map data comes from the `svg-world-maps` / `svg-world-maps-data` projects and is
© [SimpleMaps](https://simplemaps.com), used under the
[SimpleMaps SVG Map Library License](https://simplemaps.com/resources/svg-license).
See [`scripts/sync-map-data.mjs`](./scripts/sync-map-data.mjs) and the root
[Credits](../../README.md#credits).
