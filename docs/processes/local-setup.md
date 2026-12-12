# Local setup

Install dependencies and run the Next.js app on a workstation. Every command below is `npm install` or a script in `package.json`.

There is no `test` script and there are no test files. Do not expect `npm test` to be defined.

## Prerequisites

- **Node.js `>=18.17.0`.** That range is the `engines.node` value of locked `next@14.2.35` in `package-lock.json`. This repository does not pin Node itself: `package.json` has no `engines` field, and there is no `.nvmrc` or `.node-version`. Which version STDM wants people to use is **TBD: to be confirmed by STDM**.
- **npm**, with the committed `package-lock.json` (lockfileVersion 3). There is no Yarn or pnpm lockfile.
- A git checkout of `https://github.com/stdm-la/advertising-website.git`, branch `main`, or a branch created from it.

No environment variables are required. No source file reads `process.env`. No `.env`, `.env.example`, or `.env.local` is committed. `.gitignore` ignores `.env*.local`.

## Install

From the repository root:

```bash
npm install
```

That installs the dependencies declared in `package.json` using `package-lock.json`.

## Development server

```bash
npm run dev
```

`package.json` maps `dev` to `next dev`. The script passes no port and no hostname. The process prints the local URL when it is ready. The previous root README told readers to open [http://localhost:3000](http://localhost:3000), which is the port Next.js uses when 3000 is free.

The dev server picks up the App Router entry at `src/app/page.tsx`. Product URLs look like `/products/publicidad-exterior`. Slugs are the Spanish values in `src/lib/translations.ts`.

Stop the server with Ctrl+C in that terminal.

## Production build and start

```bash
npm run build
npm start
```

- `build` is `next build`.
- `start` is `next start`. Run it after a successful `build`. It serves the production output. Like `dev`, the script sets no port.

`next.config.mjs` is an empty config, so the build uses Next.js defaults (no `basePath`, no `output: 'export'`, no custom image domains).

## Lint

```bash
npm run lint
```

`lint` is `next lint`. ESLint extends `next/core-web-vitals` (`.eslintrc.json`). There are no extra rule blocks in that file.

## What this does not cover

- Automated tests. None are configured.
- CI. The repository has no GitHub Actions workflows.
- Deploy. No deploy config is in the repo. Hosting is **TBD: to be confirmed by STDM**.

See the [process index](../processes.md).
