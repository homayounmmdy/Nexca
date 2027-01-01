# Contributing to Nexca

Thanks for your interest in Nexca! Bug fixes, features and documentation improvements are
all welcome. Nexca is a showcase project, so reviews may take a while.

## 1. Find something to work on

Browse the [issues](https://github.com/homayounmmdy/Nexca/issues), or open a new one with
the bug report or feature request template. For bigger changes, please open an issue first
so we can agree on the approach.

## 2. Set up the project

Fork the repository, then:

```bash
git clone https://github.com/YOUR-USERNAME/Nexca.git
cd Nexca
npm install                         # Node.js 20.9+ required
cp .env.example apps/admin/.env.local
npm run dev:admin                   # http://localhost:3000
```

Set `NEXT_PUBLIC_STATUS=dev` in `apps/admin/.env.local` to work without MongoDB. See the
[README](./README.md) for every script and environment variable.

## 3. Make your change

```bash
git checkout -b fix/short-description
```

- Keep changes focused: one fix or feature per pull request.
- Put shared components in `packages/ui` or `packages/templates`, not in the apps.
- Add or update tests next to the code you change (Vitest; Jest in `packages/config`).
- Add a Storybook story for new UI components (`npm run storybook` in the package).
- Update the docs and add a line under **Unreleased** in [CHANGELOG.md](./CHANGELOG.md).

## 4. Check it

```bash
npm run lint
npm test
npm run build
```

Run `npm run format` to format your code with Prettier. CI runs the same lint, tests and
builds on every pull request.

## 5. Commit

We follow [Conventional Commits](https://www.conventionalcommits.org/). Read the
[commit guidelines](./COMMIT_GUIDELINES.md) first.

```bash
git commit -m "fix(ui): resolve button alignment on mobile"
```

## 6. Open a pull request

Push your branch to your fork and open a pull request against `main`. Fill in the template,
link the issue (`Closes #123`) and add screenshots for UI changes. A maintainer will review
it and may ask for changes.

## Security

Please report vulnerabilities privately, as described in [SECURITY.md](./SECURITY.md).
