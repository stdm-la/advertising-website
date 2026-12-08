> Espejo en español de README.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés. Sincronizado en el commit este PR.

# Sitio web de empresa de publicidad

Repositorio público de GitHub de un sitio de marketing bilingüe. El texto de la interfaz presenta el negocio como **CreativeAds** ("Creative Ads Agency") y describe publicidad física en Costa Rica: publicidad exterior, rotulación, material promocional, empaques, punto de venta, vinilos vehiculares e instalaciones para eventos. El texto está en español e inglés (`src/lib/translations.ts`). El idioma predeterminado en el código es el español.

El repositorio pertenece a la organización de GitHub [`stdm-la`](https://github.com/stdm-la). El código fuente del sitio no menciona a STDM. STDM (stdm-la.com, Costa Rica) trabaja en IT, Marketing Digital y Soporte Técnico. La relación de este sitio CreativeAds con esos verticales es **TBD: to be confirmed by STDM**.

| Dato | Fuente |
| --- | --- |
| Descripción en GitHub | "Advertising Company Website" |
| Visibilidad | Público |
| Rama predeterminada | `main` |
| Licencia | Ninguna asignada en el repositorio |
| Versión del paquete | `0.1.0` en `package.json` (`"private": true`, así que npm no publicará el paquete) |
| URL de clonación | `https://github.com/stdm-la/advertising-website.git` |

## Stack

Según `package.json` y `package-lock.json`:

- **Next.js 14** con App Router (`src/app`). Rango declarado `^14.1.0`. Versión fijada en el lockfile: **14.2.35**. `next.config.mjs` exporta una configuración vacía.
- **React 18** y **React DOM 18** (`^18.2.0`).
- **TypeScript** (`^5.3.3`). `tsconfig.json` tiene `strict: true` y asigna `@/*` a `./src/*`.
- **Tailwind CSS 3** (`^3.4.1`) con PostCSS y Autoprefixer (`tailwind.config.ts`, `postcss.config.mjs`).
- **ESLint 8** con `eslint-config-next` (`^14.1.0`). `.eslintrc.json` extiende `next/core-web-vitals`.
- **Inter** (fuente de Google), cargada en `src/app/layout.tsx`.

`package.json` no tiene campo `engines`. No hay `.nvmrc` ni `.node-version`. La entrada fijada `next@14.2.35` declara `"node": ">=18.17.0"`.

El lockfile versionado es `package-lock.json` (lockfileVersion 3). No hay `yarn.lock` ni `pnpm-lock.yaml`.

## Estado

**Demo.** Evidencia del repositorio y de su historial:

- La aplicación es una página de marketing completa más una ruta de producto, con traducciones e imágenes en `public/images/`. La versión en `package.json` es `0.1.0`.
- GitHub `archived` es false. La protección de rama en `main` está apagada (`protected: false`).
- El historial va del commit inicial `a4dbfb7` (2026-01-01T18:55:21-06:00, Oscar Aleman) a `f00bf26` (fecha de autor 2026-01-12T22:24:48-06:00, es decir 2026-01-13T04:24:48Z, "Add images and replace señalizacion with rotulación"). El `created_at` del repositorio en GitHub es 2026-01-02T00:53:44Z y `pushed_at` es 2026-01-13T04:25:02Z. `f00bf26` es la punta de `main`.
- No hay directorio `.github` y el repositorio no tiene flujos de GitHub Actions.
- No hay script de pruebas ni archivos `*.test` / `*.spec`.
- `src/components/Contact.tsx` maneja el envío con `preventDefault`, registra el payload en consola y muestra `alert(...)`. Ninguna petición sale del navegador.
- Los enlaces sociales del pie en `src/components/Footer.tsx` usan `href="#"`.
- No hay archivo de despliegue en el árbol (`amplify.yml`, `vercel.json`, `netlify.toml`, `Dockerfile` ni un workflow).

Dónde está alojado el sitio es **TBD: to be confirmed by STDM**. El campo `homepage` del repositorio en GitHub es `https://main.do8d5t8bojpve.amplifyapp.com/`. Ese campo no está respaldado por una configuración de despliegue en este repositorio, así que este README no trata esa URL como un host confirmado.

## Instalar, ejecutar y lint

Estos son los scripts de `package.json`, más `npm install` porque `package-lock.json` está versionado. No hay script `test`.

```bash
npm install
npm run dev    # next dev
npm run build  # next build
npm start      # next start
npm run lint   # next lint
```

`npm run dev` ejecuta `next dev` sin bandera de puerto. El servidor de desarrollo imprime su URL local. El README anterior indicaba abrir [http://localhost:3000](http://localhost:3000), que es el puerto que usa Next.js cuando el 3000 está libre.

Ningún archivo fuente lee `process.env`. No hay un `.env` versionado. `.gitignore` ignora `.env*.local`.

Detalle y la secuencia de arranque en producción: [docs/processes/local-setup.es.md](docs/processes/local-setup.es.md).

## Qué contiene la aplicación

- **Inicio** (`src/app/page.tsx`): Hero, Products, Portfolio, About, Contact. `src/app/layout.tsx` los envuelve con `Header`, `Footer` y `LanguageProvider`.
- **Ruta de producto** `src/app/products/[slug]/page.tsx`: página de cliente. Carga el producto con `getProductBySlug` desde `src/lib/products.ts`. Los slugs en `src/lib/translations.ts` están en español: `publicidad-exterior`, `rotulacion`, `material-promocional`, `diseno-empaques`, `publicidad-impresa`, `diseno-punto-venta`, `vinilos-vehiculares`, `instalaciones-eventos`. `getAllProductSlugs()` se exporta y no se usa.
- **Idioma**: estado inicial `'es'` en `src/contexts/LanguageContext.tsx`, y `<html lang="es">` en el layout. `LanguageSwitcher` guarda `es` o `en` en `localStorage` bajo la clave `language`.
- **Metadatos** en `src/app/layout.tsx`: título `Creative Ads Agency - Transform Your Brand`.
- **Colores** en `tailwind.config.ts`: `primary` `#0066FF`, `secondary` `#FF6B35`.
- **Imágenes**: `public/images/README.md` describe `hero/`, `products/`, `portfolio/` y `about/`. Los archivos que hoy están en git son `hero/hero-bg.jpg`, `about/about-team.jpg` y fotos de producto para `publicidad-exterior` y `rotulacion` (imagen base más `-1`, `-2` y `-3`). `ImageWithFallback` envuelve `next/image`. Su propio comentario indica que un archivo ausente muestra el estado de imagen rota.

Textos de contacto en las traducciones: dirección `San José, Costa Rica`; correos `hola@creativeads.cr` (español) y `hello@creativeads.cr` (inglés); teléfono `+506 2222-0000`. Si esos contactos están operativos es **TBD: to be confirmed by STDM**.

## Estructura del proyecto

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

El README anterior listaba `Services.tsx`. Ese componente se eliminó cuando la interfaz pasó de servicios a productos (commits `0a7746a` y `6051ab2`, 2026-01-01).

## Documentación

Índice de procesos: [docs/processes.es.md](docs/processes.es.md). Versión en inglés: [docs/processes.md](docs/processes.md).

Este archivo es el espejo en español de [README.md](README.md).
