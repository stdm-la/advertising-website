# Advertising Company Website

Public GitHub repository for a bilingual marketing site. The interface copy brands the business as **CreativeAds** ("Creative Ads Agency") and describes physical advertising in Costa Rica: outdoor advertising, signage, promotional print, packaging, point of sale, vehicle wraps, and event installations. Copy is Spanish and English (`src/lib/translations.ts`). The default language in code is Spanish.

The repository belongs to the GitHub organization [`stdm-la`](https://github.com/stdm-la). The site source does not mention STDM. STDM (stdm-la.com, Costa Rica) works in IT, Digital Marketing, and Technical Support. How this CreativeAds site relates to those verticals is **TBD: to be confirmed by STDM**.

| Fact | Source |
| --- | --- |
| GitHub description | "Advertising Company Website" |
| Visibility | Public |
| Default branch | `main` |
| License | None set on the repository |
| Package version | `0.1.0` in `package.json` (`"private": true`, so npm will not publish the package) |
| Clone URL | `https://github.com/stdm-la/advertising-website.git` |

## Stack

From `package.json` and `package-lock.json`:

- **Next.js 14** with the App Router (`src/app`). Declared range `^14.1.0`. Locked version **14.2.35**. `next.config.mjs` exports an empty config.
- **React 18** and **React DOM 18** (`^18.2.0`).
- **TypeScript** (`^5.3.3`). `tsconfig.json` sets `strict: true` and maps `@/*` to `./src/*`.
- **Tailwind CSS 3** (`^3.4.1`) with PostCSS and Autoprefixer (`tailwind.config.ts`, `postcss.config.mjs`).
- **ESLint 8** with `eslint-config-next` (`^14.1.0`). `.eslintrc.json` extends `next/core-web-vitals`.
- **Inter** (Google font), loaded in `src/app/layout.tsx`.

`package.json` has no `engines` field. There is no `.nvmrc` or `.node-version`. The locked `next@14.2.35` entry declares `"node": ">=18.17.0"`.

The committed lockfile is `package-lock.json` (lockfileVersion 3). There is no `yarn.lock` or `pnpm-lock.yaml`.

## Status

**Demo.** Evidence from the repository and its history:

- The app is a complete marketing page plus a product route, with translations and images under `public/images/`. `package.json` version is `0.1.0`.
- GitHub `archived` is false. Branch protection on `main` is off (`protected: false`).
- History runs from the initial commit `a4dbfb7` (2026-01-01T18:55:21-06:00, Oscar Aleman) through `f00bf26` (author date 2026-01-12T22:24:48-06:00, which is 2026-01-13T04:24:48Z, "Add images and replace señalizacion with rotulación"). The GitHub repository `created_at` is 2026-01-02T00:53:44Z and `pushed_at` is 2026-01-13T04:25:02Z. `f00bf26` is the tip of `main`.
- There is no `.github` directory and the repository has no GitHub Actions workflows.
- There is no test script and no `*.test` / `*.spec` files.
- `src/components/Contact.tsx` handles submit by calling `preventDefault`, logging the payload, and showing `alert(...)`. No request leaves the browser.
- Footer social links in `src/components/Footer.tsx` use `href="#"`.
- No deploy file is in the tree (`amplify.yml`, `vercel.json`, `netlify.toml`, `Dockerfile`, or a workflow).

Where the site is hosted is **TBD: to be confirmed by STDM**. The GitHub repository `homepage` field is `https://main.do8d5t8bojpve.amplifyapp.com/`. That field is not backed by a deploy config in this repo, so this README does not treat the URL as a confirmed host.

## Install, run, and lint

These are the scripts in `package.json`, plus `npm install` because `package-lock.json` is committed. There is no `test` script.

```bash
npm install
npm run dev    # next dev
npm run build  # next build
npm start      # next start
npm run lint   # next lint
```

`npm run dev` runs `next dev` with no port flag. The dev server prints its local URL. The previous README told readers to open [http://localhost:3000](http://localhost:3000), which is the port Next.js uses when 3000 is free.

No source file reads `process.env`. No `.env` file is committed. `.gitignore` ignores `.env*.local`.

Details and the production-start sequence: [docs/processes/local-setup.md](docs/processes/local-setup.md).

## What the app contains

- **Home** (`src/app/page.tsx`): Hero, Products, Portfolio, About, Contact. `src/app/layout.tsx` wraps them with `Header`, `Footer`, and `LanguageProvider`.
- **Product route** `src/app/products/[slug]/page.tsx`: a client page. It loads the product with `getProductBySlug` from `src/lib/products.ts`. Slugs in `src/lib/translations.ts` are Spanish: `publicidad-exterior`, `rotulacion`, `material-promocional`, `diseno-empaques`, `publicidad-impresa`, `diseno-punto-venta`, `vinilos-vehiculares`, `instalaciones-eventos`. `getAllProductSlugs()` is exported and unused.
- **Language**: initial state `'es'` in `src/contexts/LanguageContext.tsx`, and `<html lang="es">` in the layout. `LanguageSwitcher` stores `es` or `en` in `localStorage` under the key `language`.
- **Metadata** in `src/app/layout.tsx`: title `Creative Ads Agency - Transform Your Brand`.
- **Colors** in `tailwind.config.ts`: `primary` `#0066FF`, `secondary` `#FF6B35`.
- **Images**: `public/images/README.md` describes `hero/`, `products/`, `portfolio/`, and `about/`. Files currently in git are `hero/hero-bg.jpg`, `about/about-team.jpg`, and product photos for `publicidad-exterior` and `rotulacion` (base image plus `-1`, `-2`, and `-3`). `ImageWithFallback` wraps `next/image`. Its own comment says a missing file shows the broken-image state.

Contact strings in the translations: address `San José, Costa Rica`; emails `hola@creativeads.cr` (Spanish) and `hello@creativeads.cr` (English); phone `+506 2222-0000`. Whether those contacts are operational is **TBD: to be confirmed by STDM**.

## Project structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── products/[slug]/page.tsx
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── ImageWithFallback.tsx
│   ├── LanguageSwitcher.tsx
│   ├── Portfolio.tsx
│   └── Products.tsx
├── contexts/
│   └── LanguageContext.tsx
└── lib/
    ├── products.ts
    └── translations.ts
public/images/
tailwind.config.ts
postcss.config.mjs
next.config.mjs
```

The previous README listed `Services.tsx`. That component was removed when the UI was renamed from services to products (commits `0a7746a` and `6051ab2`, 2026-01-01).

## Documentation

Process index: [docs/processes.md](docs/processes.md).

Spanish mirror of this file: [README.es.md](README.es.md).
