# Nexca

> [!NOTE]
> Nexca started in February 2024 as a personal playground for trying out new tools and
> tech stacks. It is a showcase project, not a supported product: there is no roadmap or
> official support, and it is not recommended for production use as-is. Enjoy exploring it!

![Nexca](https://github.com/user-attachments/assets/f81b403d-79f7-4e75-aff6-1dfe27b3897e)

Nexca is an open-source CMS and admin panel built with Next.js. It lets agencies, bloggers
and creators manage posts, sections, services, ads, releases, contacts and maps from one
dashboard, and publish them through a set of ready-made news templates.

- Live demo: <https://nexca.vercel.app>
- In-app help: <https://nexca.vercel.app/admin/help>
- Docs: <https://nexca-docs.vercel.app/>

## Features

- **Nexca theme**: an indigo design system built on Tailwind CSS 4 and daisyUI 5, with a
  light `nexca` theme and a `nexca-dark` theme picked automatically from the OS setting
  (other daisyUI themes stay selectable in the settings).
- **Glass header**: a glassmorphism header with pill navigation and a mobile menu.
- **Unified landing page**: one consistent indigo design across every landing section.
- **Interactive maps**: a world map and per-country maps powered by
  [`svg-world-maps`](https://www.npmjs.com/package/svg-world-maps), covering 210 countries.
  Country map data is served as static JSON and loaded on demand.
- **Admin panel**: create and edit posts (rich text editor built on Tiptap), sections,
  services, text and image ads, releases, map stories, contacts and newsletter emails.
- **Templates**: several front-end news templates (default, Chronicle, AI Hub, Bank News,
  Music) driven by the content in the admin panel.
- **Marketing site**: a small Vite + React site (About, Privacy Policy) that shares its pages
  with the admin app through the `@nexca/marketing-pages` package.
- **Server-side login**: admin credentials are checked on the server and never shipped to
  the browser.

## Monorepo layout

This is an npm workspaces + [Turborepo](https://turborepo.com) monorepo.

```text
apps/
  admin/              Next.js 16 app: public site, templates, maps and the admin panel
  marketing/          Vite + React marketing site
packages/
  config/             @nexca/config: shared site configuration (name, URLs, SEO)
  marketing-pages/    @nexca/marketing-pages: About and Privacy Policy pages
  templates/          @nexca/templates: template components (with Storybook)
  ui/                 @nexca/ui: shared UI components (with Storybook)
```

## Requirements

- Node.js 20.9 or newer (Node 22 LTS recommended)
- npm 10 or newer
- A MongoDB database (local or hosted, e.g. MongoDB Atlas) for the admin data.
  Set `NEXT_PUBLIC_STATUS=dev` to run on the bundled sample data instead.

## Getting started

```bash
git clone https://github.com/homayounmmdy/Nexca.git
cd Nexca
npm install

# configure the admin app
cp .env.example apps/admin/.env.local
# then edit apps/admin/.env.local

npm run dev:admin        # http://localhost:3000
```

Sign in at `/login` with the `ADMIN_USERNAME` / `ADMIN_PASSWORD` you set.

## Scripts

Run these from the repository root:

| Script                  | What it does                                            |
| ----------------------- | ------------------------------------------------------- |
| `npm run dev:admin`     | Start the admin app (Next.js) in development mode       |
| `npm run dev:marketing` | Start the marketing site (Vite) in development mode     |
| `npm run build`         | Build every workspace that has a `build` script         |
| `npm run lint`          | Lint the apps with ESLint (via Turborepo)               |
| `npm test`              | Run the test suites (via Turborepo)                     |
| `npm run format`        | Format the code with Prettier                           |

Inside `apps/admin` there are also `npm run test:ui`, `npm run coverage` and
`npm run sync-maps` (re-downloads the country map data from `svg-world-maps-data`).
`packages/ui` and `packages/templates` each have `npm run storybook`.

## Environment variables

All variables are read by `apps/admin`. See [`.env.example`](./.env.example).

| Variable                | Required | Description                                                                 |
| ----------------------- | -------- | --------------------------------------------------------------------------- |
| `MONGODB_URI`           | yes      | MongoDB connection string                                                   |
| `ADMIN_USERNAME`        | yes      | Admin login username (server-side only)                                     |
| `ADMIN_PASSWORD`        | yes      | Admin login password (server-side only)                                     |
| `SHOW_DEMO_CREDENTIALS` | no       | `true` shows the admin credentials on the login page (public demo only)     |
| `MASTER_EDITOR_KEY`     | no       | Key for the master editor page (server-side only)                           |
| `API_URL`               | yes      | Absolute base URL of the deployment, used for server-side fetches           |
| `NEXT_PUBLIC_API_URL`   | yes      | Same base URL, used for links in the browser                                |
| `NEXT_PUBLIC_STATUS`    | no       | `dev` serves bundled sample data instead of MongoDB                         |

## Deployment

The admin app is a standard Next.js app and deploys well to Vercel: create a project with
**Root Directory** `apps/admin`, keep the default build command, and add the environment
variables above. The marketing site builds to static files (`apps/marketing/dist`) that any
static host can serve.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and the
[commit guidelines](./COMMIT_GUIDELINES.md) (Conventional Commits).

See [CHANGELOG.md](./CHANGELOG.md) for release notes.
