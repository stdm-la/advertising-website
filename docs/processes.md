# Processes

English index of how this repository is set up and how changes have landed. English is the source of truth. Spanish mirrors use the `.es.md` suffix beside each file.

## Purpose and scope

This set describes `stdm-la/advertising-website` as it exists in git and on GitHub. It covers local install and run, and the branch history that is actually in the repository.

In scope:

- What the repository is (see the [README](../README.md)).
- Commands that exist in `package.json`.
- The branch and pull-request history on GitHub.

Out of scope for this set, because the repository has no matching files:

- A test suite. There is no `test` script and no test files.
- Continuous integration. There is no `.github/workflows` directory. GitHub reports zero Actions workflows.
- Deployment. There is no deploy config in the tree. Where the site is hosted is **TBD: to be confirmed by STDM**.

The site source brands the business as CreativeAds. The GitHub organization is `stdm-la`. STDM (stdm-la.com, Costa Rica) works in IT, Digital Marketing, and Technical Support. How this repository maps to those verticals is **TBD: to be confirmed by STDM**.

## Repository setup

- **Host:** GitHub, `https://github.com/stdm-la/advertising-website`.
- **Visibility:** public.
- **Default branch:** `main` (`origin/HEAD` points at `origin/main`).
- **Clone:** `git clone https://github.com/stdm-la/advertising-website.git`.
- **Install and run:** [local setup](processes/local-setup.md).
- **Node.js:** not pinned in the repo. Locked Next.js 14.2.35 requires Node.js `>=18.17.0`.
- **Package manager:** npm, via `package-lock.json`.
- **Secrets:** no `.env` file is committed. `.gitignore` ignores `.env*.local`. Application source does not read `process.env`.
- **Ignore file:** `.gitignore` also ignores `node_modules`, `.next`, `/out`, `/coverage`, `/build`, and `.vercel`. The `.vercel` rule is present. There is no `vercel.json` in the repository.

## Branch and PR workflow

What the history shows. A written policy for future changes is **TBD: to be confirmed by STDM**.

Branch protection on `main` is off (`protected: false` on the GitHub branch API). Required status checks are off. The history matches that setting: some commits landed through pull requests, and some were committed directly on `main`.

GitHub merge settings at the time of this document (they live in repository settings, not in git):

- Merge commits, squash merges, and rebase merges are all allowed.
- Auto-merge is off.
- `delete_branch_on_merge` is false.

Observed history (oldest first):

| Commit | What landed |
| --- | --- |
| `a4dbfb7` | Initial commit, 2026-01-01T18:55:21-06:00, author name "Oscar Aleman". First parent of `main`. |
| `bbbf22e`, `909d35d` | Language support on branch `i18n-setup`. These are on the second parent of the merge below. |
| `cbcf7d3` | Merge pull request **#1** from `stdm-la/i18n-setup` into `main`. Author name on the merge: "Óscar Alemán". |
| `1b232b9` | Deletes `PR_DESCRIPTION.md` on `main`. That file is not in the tree. The deleted file was an English pull-request summary. |
| `b022c87` through `1a8b260` | Services pages, then a rename from services to products. These are first-parent commits on `main`. |
| `cfb2627` | Image directories and menu fixes, on branch `2026-01-11-t4zp`. |
| `a1e0741` | Merge pull request **#2** from `stdm-la/2026-01-11-t4zp`. |
| `22c0fc8` | Further image work and `ImageWithFallback`, again on `2026-01-11-t4zp`. |
| `ffd6140` | Merge pull request **#3** from the same branch `2026-01-11-t4zp`. |
| `f00bf26` | Direct commit on `main`, author date 2026-01-12T22:24:48-06:00 (2026-01-13T04:24:48Z), author "Oscar Aleman": "Add images and replace señalizacion with rotulación". This is the tip of `main` before the documentation branch. |

Author names in git are `Oscar Aleman` and `Óscar Alemán`. The GitHub login on `f00bf26` is `oscar-aleman`.

Remote branches that still exist besides `main`: `i18n-setup` and `2026-01-11-t4zp`.

There is no `CONTRIBUTING.md`, no pull-request template, and no `CODEOWNERS`. `PR_DESCRIPTION.md` existed and was deleted in `1b232b9`.

## Process map

| Process | English | Spanish mirror |
| --- | --- | --- |
| Local setup (install, dev server, production build, lint) | [local-setup.md](processes/local-setup.md) | [local-setup.es.md](processes/local-setup.es.md) |

CI, deployment, and testing do not have process files. See follow-ups.

## Known follow-ups

- **No Spanish-only docs to translate.** The only pre-existing Markdown files were `README.md` and `public/images/README.md`, both in English. `public/images/README.md` was left unchanged and has no Spanish mirror in this change.
- **Testing.** Add `docs/processes/testing.md` when a test script or test files exist.
- **CI.** Add `docs/processes/ci.md` when a workflow exists. Today the workflow list is empty.
- **Deployment and hosting.** Add `docs/processes/deployment.md` when a deploy config is in the repo or STDM confirms the host. The GitHub `homepage` field is `https://main.do8d5t8bojpve.amplifyapp.com/`. Hosting remains **TBD: to be confirmed by STDM**.
- **CreativeAds and STDM.** Confirm whether this site is a client project, a demo for the Digital Marketing vertical, or another use. **TBD: to be confirmed by STDM**.
- **Node.js standard.** Confirm which Node.js version STDM expects. The repo does not pin one. **TBD: to be confirmed by STDM**.
- **Branch policy.** Confirm whether new work must go through a pull request. History includes both pull requests and direct commits on unprotected `main`. **TBD: to be confirmed by STDM**.
- **License.** GitHub reports no license. **TBD: to be confirmed by STDM**.
- **Contact form.** `Contact.tsx` does not submit anywhere. Document the destination when one exists.
- **Contact details in the copy** (`hola@creativeads.cr`, `hello@creativeads.cr`, `+506 2222-0000`) are present in `src/lib/translations.ts`. Whether they are real operational contacts is **TBD: to be confirmed by STDM**.
