# @nexca/templates

Shared building blocks for Nexca's news templates. Part of [Nexca](../../README.md).

## What it exports

From [`src/index.ts`](./src/index.ts):

| Export           | Description                                                                                                                                                     |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BulletPostItem` | A list item (`<li>`) showing a bullet icon and the post title as a Next.js `Link` to `/posts/<_id>/<slug>`. Takes a single `post` prop of type `PostsCashType`. |

Internal files, not re-exported from the entry point:

- `src/types.ts`: `PostsCashType` and `CategoryType`.
- `src/utils.ts`: `postLinkGenerator(_id, title)`, which builds the post URL from a slugified title.
- `src/cash.ts`: sample posts used by the stories and tests.

The component uses `next/link`, so `next` is a peer dependency. Styling is Tailwind and
daisyUI classes.

## How it is consumed

`apps/admin` uses `BulletPostItem` in the Bank News template
(`src/app/(features)/templates/bank-news/components/MarketSummary.tsx`).

## Scripts

| Script            | Command                 |
| ----------------- | ----------------------- |
| `test`            | `vitest run`            |
| `test:watch`      | `vitest`                |
| `test:ui`         | `vitest --ui`           |
| `test:coverage`   | `vitest run --coverage` |
| `storybook`       | `storybook dev -p 6006` |
| `build-storybook` | `storybook build`       |

Tests live in `src/__test__`, stories in `src/stories`.

## Usage

```tsx
import { BulletPostItem } from "@nexca/templates";

export const LatestList = ({ posts }) => (
  <ul className="space-y-2">
    {posts.map((post) => (
      <BulletPostItem key={post._id} post={post} />
    ))}
  </ul>
);
```
