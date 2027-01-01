# @nexca/marketing-pages

Shared marketing pages (About, Privacy Policy) for Nexca, written as plain React
components so they can be rendered by both apps. Part of [Nexca](../../README.md).

## What it exports

From [`index.ts`](./index.ts):

| Export              | Source                         | Description                                                                                                                                             |
| ------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AboutPage`         | `pages/about/page.tsx`         | About page: intro, content sections and a technology grid, built from `pages/about/content.ts` with the local `SectionHeader` and `TechCard` components |
| `PrivacyPolicyPage` | `pages/privacyPolicy/page.tsx` | Privacy policy text, using the site name and email from `@nexca/config`                                                                                 |

Both pages use `Container` and `PageHeader` from [`@nexca/ui`](../ui/README.md) and
`SiteConfig` from [`@nexca/config`](../config/README.md). `AboutPage` renders a `Link`
from `react-router`, so it must be rendered inside a React Router router.

The package ships TypeScript source (`"type": "module"`, no build step). Its Tailwind
classes are picked up by each app through `@source "../../../packages/marketing-pages"`
in the app's CSS (`apps/marketing/src/index.css`, `apps/admin/src/app/globals.css`).

## How it is consumed

- `apps/marketing` mounts `AboutPage` at `/about` and `PrivacyPolicyPage` at
  `/privacy-policy` with `createBrowserRouter` (`src/main.tsx`).
- `apps/admin` renders `PrivacyPolicyPage` in `src/app/(pages)/privacy_policy/page.tsx`.
  The admin `/about` page is its own Next.js implementation and does not use `AboutPage`.

## Scripts

None. The package has no `scripts` or tests of its own.

## Usage

```tsx
import { AboutPage, PrivacyPolicyPage } from "@nexca/marketing-pages";
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  { path: "/about", Component: AboutPage },
  { path: "/privacy-policy", Component: PrivacyPolicyPage },
]);

export const App = () => <RouterProvider router={router} />;
```
