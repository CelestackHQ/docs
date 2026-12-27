---
title: Deploy from the CLI
description: Deploy a folder straight from your computer, without connecting GitHub.
---

You don't need GitHub to use Celestack. The [CLI](/cli/install/) can upload a folder and deploy it, with the same builds, frameworks, live logs, environment variables and Tailscale as projects imported from GitHub.

## First deploy

In your project's folder:

```sh
celestack deploy
```

The first time, it offers to create a project, named after your `package.json` or the folder:

```
No project for this folder yet. Create one named (my-site) ↵
✓ Created my-site and linked this folder to it (.celestack/)
Packed 42 files, 180 KB
Detected: Vite 7 · Polaris (static)
Deploying my-site
…
✓ Live in 31s at https://my-site.celestack.dev
```

To choose the name without being asked, for example in a script:

```sh
celestack deploy --new my-site
```

## Later deploys

Run `celestack deploy` in the same folder, or any folder inside it. The folder remembers its project in `.celestack/project.json`; that folder keeps itself out of Git. Delete it to unlink.

Other commands work there too, without naming the project: `celestack logs -f`, `celestack env ls`, `celestack open`.

## Previews

```sh
celestack deploy --preview
```

builds the folder at its own preview address, leaving production as it is. Previews use the variables marked **Preview**.

## What gets uploaded

Everything in the folder, except:

- `node_modules` and other dependency folders: the build installs dependencies itself;
- `.env` and `.env.*` files (but not `.env.example`): put secrets in [environment variables](/guides/environment-variables/) instead;
- build caches: `.next`, `.nuxt`, `.svelte-kit`, `.astro`, `.output`, `.vercel`, `.turbo`, `.cache`;
- `.git`, `.DS_Store` and `*.log` files;
- in a Git repository, anything your `.gitignore` lists. Files you haven't committed yet are included.

The upload can be up to 100 MB compressed. Symbolic links are skipped.

Files go straight to storage over an upload address that works once, for that deployment only.

## Settings

Build settings are [detected](/guides/frameworks/) from each upload, just as from a repository. Change the commands under the project's **Settings → Build**.

## Describe a deployment

In a Git repository, each deployment shows your branch and last commit, noting uncommitted changes. Elsewhere, or to say something else:

```sh
celestack deploy -m "Try the new header"
```

## Redeploy

**Redeploy** in the dashboard rebuilds the files of the newest production upload, for example after changing environment variables. To deploy new files, run `celestack deploy` again.

## Deploy local files to a GitHub project

Projects imported from GitHub deploy from GitHub. To try local changes on one without pushing:

```sh
celestack deploy --upload            # to production
celestack deploy --upload --preview  # to a preview address
```

## In CI

```sh
CELESTACK_TOKEN=… celestack deploy --new my-site   # the first time
CELESTACK_TOKEN=… celestack deploy -p my-site      # afterwards
```

See [Tokens and CI](/cli/tokens/).
