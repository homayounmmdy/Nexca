# Nexca marketing

A small Vite + React 19 single-page app that renders the shared pages from
[`@nexca/marketing-pages`](../../packages/marketing-pages/README.md) with React Router.
Part of [Nexca](../../README.md); see the root README for
[requirements and setup](../../README.md#getting-started).

## Routes

Defined with `createBrowserRouter` in [`src/main.tsx`](./src/main.tsx):

| Route             | Component           |
| ----------------- | ------------------- |
| `/about`          | `AboutPage`         |
| `/privacy-policy` | `PrivacyPolicyPage` |

No other routes are defined, including `/`.

## Layout

```text
index.html        Vite entry HTML
src/main.tsx      Router and app root
src/index.css     Tailwind import; @source points at packages/marketing-pages
public/           Static assets (favicon, icons)
vite.config.ts    @vitejs/plugin-react and @tailwindcss/vite
```

## Scripts

Run from `apps/marketing`, or from the root with `--workspace=apps/marketing`.

| Script    | Command                | Description                                        |
| --------- | ---------------------- | -------------------------------------------------- |
| `dev`     | `vite`                 | Development server (root: `npm run dev:marketing`) |
| `build`   | `tsc -b && vite build` | Type-check and build to `dist/`                    |
| `lint`    | `eslint .`             | Lint                                               |
| `preview` | `vite preview`         | Serve the built `dist/` locally                    |

```bash
# from the repository root
npm run dev:marketing
npm run build --workspace=apps/marketing   # outputs apps/marketing/dist
```

The build output in `dist/` is a static SPA. When hosting it, rewrite unknown paths to
`index.html` so the client-side routes resolve on reload.
