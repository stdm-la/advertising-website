> Espejo en español de docs/processes.md. Fuente de verdad: la versión en inglés; si difieren, prevalece el inglés. Sincronizado en el commit este PR.

# Procesos

Índice en español de cómo está armado este repositorio y de cómo han entrado los cambios. El inglés es la fuente de verdad. Los espejos en español usan el sufijo `.es.md` junto a cada archivo.

## Propósito y alcance

Este conjunto describe `stdm-la/advertising-website` tal como está en git y en GitHub. Cubre la instalación y la ejecución local, y el historial de ramas que realmente está en el repositorio.

Dentro del alcance:

- Qué es el repositorio (ver el [README](../README.es.md); inglés: [README.md](../README.md)).
- Comandos que existen en `package.json`.
- El historial de ramas y pull requests en GitHub.

Fuera de este conjunto, porque el repositorio no tiene archivos que correspondan:

- Una suite de pruebas. No hay script `test` ni archivos de prueba.
- Integración continua. No hay directorio `.github/workflows`. GitHub informa cero flujos de Actions.
- Despliegue. No hay configuración de despliegue en el árbol. Dónde está alojado el sitio es **TBD: to be confirmed by STDM**.

El código fuente del sitio presenta el negocio como CreativeAds. La organización de GitHub es `stdm-la`. STDM (stdm-la.com, Costa Rica) trabaja en IT, Marketing Digital y Soporte Técnico. Cómo se relaciona este repositorio con esos verticales es **TBD: to be confirmed by STDM**.

## Preparación del repositorio

- **Host del código:** GitHub, `https://github.com/stdm-la/advertising-website`.
- **Visibilidad:** público.
- **Rama predeterminada:** `main` (`origin/HEAD` apunta a `origin/main`).
- **Clonar:** `git clone https://github.com/stdm-la/advertising-website.git`.
- **Instalar y ejecutar:** [puesta en marcha local](processes/local-setup.es.md).
- **Node.js:** no está fijado en el repositorio. Next.js 14.2.35, fijado en el lockfile, exige Node.js `>=18.17.0`.
- **Gestor de paquetes:** npm, mediante `package-lock.json`.
- **Secretos:** no hay un `.env` versionado. `.gitignore` ignora `.env*.local`. El código de la aplicación no lee `process.env`.
- **Archivo ignore:** `.gitignore` también ignora `node_modules`, `.next`, `/out`, `/coverage`, `/build` y `.vercel`. La regla `.vercel` está presente. No hay `vercel.json` en el repositorio.

## Flujo de ramas y pull requests

Lo que muestra el historial. Una política escrita para cambios futuros es **TBD: to be confirmed by STDM**.

La protección de rama en `main` está apagada (`protected: false` en la API de ramas de GitHub). Las comprobaciones de estado obligatorias están apagadas. El historial coincide con ese ajuste: algunos commits entraron por pull requests y otros se hicieron directo en `main`.

Ajustes de merge en GitHub al momento de este documento (viven en la configuración del repositorio, no en git):

- Están permitidos el merge commit, el squash y el rebase.
- El auto-merge está apagado.
- `delete_branch_on_merge` es false.

Historial observado (del más antiguo al más reciente):

| Commit | Qué entró |
| --- | --- |
| `a4dbfb7` | Commit inicial, 2026-01-01T18:55:21-06:00, nombre de autor "Oscar Aleman". Primer padre de `main`. |
| `bbbf22e`, `909d35d` | Soporte de idiomas en la rama `i18n-setup`. Están en el segundo padre del merge de abajo. |
| `cbcf7d3` | Merge del pull request **#1** desde `stdm-la/i18n-setup` hacia `main`. Nombre de autor en el merge: "Óscar Alemán". |
| `1b232b9` | Borra `PR_DESCRIPTION.md` en `main`. Ese archivo no está en el árbol. El archivo borrado era un resumen de pull request en inglés. |
| `b022c87` a `1a8b260` | Páginas de servicios y luego el cambio de nombre de servicios a productos. Son commits de primer padre en `main`. |
| `cfb2627` | Directorios de imágenes y ajustes de menú, en la rama `2026-01-11-t4zp`. |
| `a1e0741` | Merge del pull request **#2** desde `stdm-la/2026-01-11-t4zp`. |
| `22c0fc8` | Más trabajo de imágenes e `ImageWithFallback`, de nuevo en `2026-01-11-t4zp`. |
| `ffd6140` | Merge del pull request **#3** desde la misma rama `2026-01-11-t4zp`. |
| `f00bf26` | Commit directo en `main`, fecha de autor 2026-01-12T22:24:48-06:00 (2026-01-13T04:24:48Z), autor "Oscar Aleman": "Add images and replace señalizacion with rotulación". Es la punta de `main` antes de la rama de documentación. |

Los nombres de autor en git son `Oscar Aleman` y `Óscar Alemán`. El login de GitHub en `f00bf26` es `oscar-aleman`.

Ramas remotas que siguen existiendo además de `main`: `i18n-setup` y `2026-01-11-t4zp`.

No hay `CONTRIBUTING.md`, ni plantilla de pull request, ni `CODEOWNERS`. `PR_DESCRIPTION.md` existió y se eliminó en `1b232b9`.

## Mapa de procesos

| Proceso | Inglés | Espejo en español |
| --- | --- | --- |
| Puesta en marcha local (instalación, servidor de desarrollo, build de producción, lint) | [local-setup.md](processes/local-setup.md) | [local-setup.es.md](processes/local-setup.es.md) |

CI, despliegue y pruebas no tienen archivo de proceso. Ver pendientes.

## Pendientes conocidos

- **No hay documentos solo en español para traducir.** Los únicos Markdown previos eran `README.md` y `public/images/README.md`, ambos en inglés. `public/images/README.md` se dejó igual y no tiene espejo en español en este cambio.
- **Pruebas.** Añadir `docs/processes/testing.md` cuando exista un script de pruebas o archivos de prueba.
- **CI.** Añadir `docs/processes/ci.md` cuando exista un workflow. Hoy la lista de workflows está vacía.
- **Despliegue y alojamiento.** Añadir `docs/processes/deployment.md` cuando haya una configuración de despliegue en el repositorio o STDM confirme el host. El campo `homepage` de GitHub es `https://main.do8d5t8bojpve.amplifyapp.com/`. El alojamiento sigue **TBD: to be confirmed by STDM**.
- **CreativeAds y STDM.** Confirmar si este sitio es un proyecto de cliente, una demo del vertical de Marketing Digital u otro uso. **TBD: to be confirmed by STDM**.
- **Estándar de Node.js.** Confirmar qué versión de Node.js espera STDM. El repositorio no fija una. **TBD: to be confirmed by STDM**.
- **Política de ramas.** Confirmar si el trabajo nuevo debe pasar por un pull request. El historial incluye pull requests y commits directos en `main` sin protección. **TBD: to be confirmed by STDM**.
- **Licencia.** GitHub no informa licencia. **TBD: to be confirmed by STDM**.
- **Formulario de contacto.** `Contact.tsx` no envía a ningún destino. Documentar el destino cuando exista.
- **Datos de contacto en el texto** (`hola@creativeads.cr`, `hello@creativeads.cr`, `+506 2222-0000`) están en `src/lib/translations.ts`. Si son contactos operativos reales es **TBD: to be confirmed by STDM**.
