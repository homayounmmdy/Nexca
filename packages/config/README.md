# @nexca/config

Shared site configuration for the Nexca monorepo. Part of [Nexca](../../README.md).

## What it exports

The package has a single source file, [`site-config.ts`](./site-config.ts) (set as both
`main` and `types`), with one default export, `SiteConfig`: a plain object holding the
site's identity and SEO metadata.

| Key                                                  | Purpose                        |
| ---------------------------------------------------- | ------------------------------ |
| `name`, `title`, `description`, `slogan`, `keywords` | Site name and SEO text         |
| `siteURL`, `lang`, `dir`, `robots`                   | Base URL and document metadata |
| `authors`, `author`, `authorID`                      | Author metadata                |
| `email`, `phoneNumber`, `github`, `linkedin`         | Contact and social links       |

Edit this file to rebrand the site; every consumer reads from it.

## How it is consumed

- `apps/admin` imports it throughout: the root layout and metadata, `robots.ts`,
  `sitemap.ts`, the landing page, the footer, the contacts and post pages, and others.
- `packages/marketing-pages` uses it in the About and Privacy Policy pages.

## Scripts

| Script       | Command                             |
| ------------ | ----------------------------------- |
| `test`       | `jest` (runs `site-config.test.ts`) |
| `test:watch` | `jest --watch`                      |

## Usage

```tsx
import SiteConfig from "@nexca/config";

export const metadata = {
  title: SiteConfig.title,
  description: SiteConfig.description,
};

export const Footer = () => (
  <a href={`mailto:${SiteConfig.email}`}>{SiteConfig.name}</a>
);
```
