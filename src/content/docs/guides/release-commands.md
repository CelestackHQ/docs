---
title: Release commands
description: Run a database migration, or any command, once before each new version goes live.
---

A **release command** runs once after the build and before the new version goes live. Its usual job is a database migration: the tables are ready before the code that needs them gets its first visitor.

If the command fails, the new version doesn't go live, and visitors keep the version they have.

Release commands work for apps with a server, on [Pulsar and Sirius](/guides/how-projects-run/). Static sites don't have one.

## Set it

Open **Settings → Build** and fill in **Release command**. It applies from the next deployment. Some examples:

| Tool | Command |
| --- | --- |
| Prisma | `npx prisma migrate deploy` |
| Drizzle | `npx drizzle-kit migrate` |
| Django | `python manage.py migrate --noinput` |
| Rails | `bin/rails db:migrate` |
| Your own script | `node scripts/migrate.js` |

## How it runs

- **In the new version's image**, in its working directory, with your **Production** [variables](/guides/environment-variables/) and your [private network](/guides/tailscale/) if you connected one.
- **In a container of its own**, with as much memory as one copy of the app, at least 512 MB. Files it writes don't reach the app.
- **For up to 30 minutes.** It has to end by itself: don't use the command that starts your app.
- **One at a time.** If two deployments finish together, the second waits for the first to go live.

A command that is only words runs directly, so it works in images without a shell. One with `&&`, quotes or `$NAME` runs in `/bin/sh`.

Running it adds about a minute to a deployment, plus the time the command takes. What it prints is in the build log.

## When it runs

| | |
| --- | --- |
| A new production version goes live | Yes |
| **Redeploy**, also with the existing build | Yes |
| **Make live** on a version newer than the live one | Yes, unless it already ran for that version |
| **Make live** on an older version (a rollback) | No |
| Previews | No |
| Changing the size, or resuming a paused app | No |

It can run again for the same code, so it must be safe to repeat. Migration tools are: they skip what was applied before.

## If it fails

The deployment page says **The release command failed**, with the line that explains it. Fix it and push again, or choose **Try again**.

What the command changed before it failed stays changed. Celestack can't undo changes in your database.

If its program wasn't found, check that the package is installed in the finished image. A Dockerfile that installs only production packages leaves out tools from `devDependencies`.

## Stop it

While it runs, the deployment is **Releasing**. Choose **Stop release command** to cancel the deployment. What the command did until then stays.

## Write migrations that both versions survive

The old version keeps serving while the command runs, and for a moment after. A rollback doesn't undo migrations either. So change the database in steps that the old code can live with:

1. **Add** the new column or table, and deploy code that writes it.
2. **Move** the data and switch the code to it.
3. **Remove** the old column in a later deployment, once nothing uses it.
