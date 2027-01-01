# @nexca/ui

Shared React UI components for Nexca, styled with Tailwind CSS and daisyUI classes.
Part of [Nexca](../../README.md).

## What it exports

From [`src/index.ts`](./src/index.ts):

| Export       | Description                                                                                                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`     | `<button>` with the daisyUI `btn` class and a color variant (`color`, default `btn-primary`; `btn-null` for none). `removeDefaultStyle` drops both classes. Passes through all button attributes. |
| `Container`  | Layout wrapper that accepts a `className`.                                                                                                                                                        |
| `FormatTime` | Formats a `timestamp` string with `toLocaleString('en-GB', options)`; defaults to `DD/MM/YYYY`.                                                                                                   |
| `Input`      | Input with optional `label`, `icon` and daisyUI `input-*` color.                                                                                                                                  |
| `PageHeader` | Gradient page header with `title`, `description` and an optional `createdAt` date.                                                                                                                |
| `Textarea`   | Textarea with optional `label`, `icon` and daisyUI `textarea-*` color.                                                                                                                            |

Prop types (`ButtonType`, `InputType`, `TextareaType`, `AllowedColors`) are defined in
`src/types.ts` but are not re-exported from the entry point.

## How it is consumed

- `apps/admin` is the main consumer: `Button`, `Container`, `Input` and `Textarea` are
  used across the public pages, landing page, login form, maps, templates and the admin
  forms. (The admin app has its own `FormatTime` in `src/components/molecules`.)
- `packages/marketing-pages` uses `Container` and `PageHeader`.

## Scripts

| Script            | Command                 |
| ----------------- | ----------------------- |
| `test`            | `vitest run`            |
| `test:watch`      | `vitest`                |
| `test:ui`         | `vitest --ui`           |
| `test:coverage`   | `vitest run --coverage` |
| `storybook`       | `storybook dev -p 6006` |
| `build-storybook` | `storybook build`       |

Tests live in `src/__test__` (one per component), stories in `src/stories`
(Button, Container, Input, Textarea).

## Usage

```tsx
import { Button, Container, Input, PageHeader } from "@nexca/ui";

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" description="Send us a message." />
      <Container className="py-8">
        <Input label="Email" type="email" name="email" />
        <Button color="btn-success" type="submit">
          Send
        </Button>
      </Container>
    </>
  );
}
```
