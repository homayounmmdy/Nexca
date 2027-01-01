# Security policy

Nexca is a showcase project without official support, but security reports are still
welcome.

## Supported versions

Only the latest release on `main` (currently 4.x) receives fixes.

## Reporting a vulnerability

Please do **not** open a public issue for security problems. Instead, use GitHub's
[private vulnerability reporting](https://github.com/homayounmmdy/Nexca/security/advisories/new)
and include:

- what is affected (app, route, package) and the version or commit
- steps to reproduce, or a proof of concept
- the impact you expect

You should get a first reply within a week. Please give a reasonable time to fix the issue
before disclosing it publicly.

## Deployment checklist

- Set `ADMIN_USERNAME`, `ADMIN_PASSWORD` and `MASTER_EDITOR_KEY` to strong, unique values.
- Leave `SHOW_DEMO_CREDENTIALS` unset (or `false`) on anything but a public demo.
- Remove the legacy `NEXT_PUBLIC_USERNAME` / `NEXT_PUBLIC_PASSWORD` /
  `NEXT_PUBLIC_MASTER_EDITOR_KEY` variables: `NEXT_PUBLIC_*` values are bundled into the
  browser code.
- Never commit `.env.local` or other env files.
