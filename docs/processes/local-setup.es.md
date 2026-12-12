> Espejo en español de docs/processes/local-setup.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés. Sincronizado en el commit este PR.

# Puesta en marcha local

Instalar dependencias y ejecutar la aplicación Next.js en una estación de trabajo. Cada comando de abajo es `npm install` o un script de `package.json`.

No hay script `test` ni archivos de prueba. `npm test` no está definido.

## Requisitos

- **Node.js `>=18.17.0`.** Ese rango es el valor `engines.node` de `next@14.2.35` fijado en `package-lock.json`. Este repositorio no fija Node por su cuenta: `package.json` no tiene campo `engines`, y no hay `.nvmrc` ni `.node-version`. Qué versión quiere STDM que se use es **TBD: to be confirmed by STDM**.
- **npm**, con el `package-lock.json` versionado (lockfileVersion 3). No hay lockfile de Yarn ni de pnpm.
- Un clon git de `https://github.com/stdm-la/advertising-website.git`, rama `main`, o una rama creada a partir de ella.

No hacen falta variables de entorno. Ningún archivo fuente lee `process.env`. No hay `.env`, `.env.example` ni `.env.local` versionados. `.gitignore` ignora `.env*.local`.

## Instalación

Desde la raíz del repositorio:

```bash
npm install
```

Eso instala las dependencias declaradas en `package.json` usando `package-lock.json`.

## Servidor de desarrollo

```bash
npm run dev
```

`package.json` asigna `dev` a `next dev`. El script no pasa puerto ni hostname. El proceso imprime la URL local cuando está listo. El README raíz anterior indicaba abrir [http://localhost:3000](http://localhost:3000), que es el puerto que usa Next.js cuando el 3000 está libre.

El servidor de desarrollo toma la entrada del App Router en `src/app/page.tsx`. Las URLs de producto tienen la forma `/products/publicidad-exterior`. Los slugs son los valores en español de `src/lib/translations.ts`.

Detén el servidor con Ctrl+C en esa terminal.

## Build de producción y arranque

```bash
npm run build
npm start
```

- `build` es `next build`.
- `start` es `next start`. Ejecútalo después de un `build` correcto. Sirve la salida de producción. Igual que `dev`, el script no fija puerto.

`next.config.mjs` es una configuración vacía, así que el build usa los valores predeterminados de Next.js (sin `basePath`, sin `output: 'export'`, sin dominios de imagen personalizados).

## Lint

```bash
npm run lint
```

`lint` es `next lint`. ESLint extiende `next/core-web-vitals` (`.eslintrc.json`). Ese archivo no tiene bloques de reglas adicionales.

## Qué no cubre esto

- Pruebas automatizadas. No hay ninguna configurada.
- CI. El repositorio no tiene flujos de GitHub Actions.
- Despliegue. No hay configuración de despliegue en el repositorio. El alojamiento es **TBD: to be confirmed by STDM**.

Ver el [índice de procesos](../processes.es.md). Inglés: [processes.md](../processes.md).
