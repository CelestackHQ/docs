---
title: Deployments and previews
description: How pushes become deployments, where previews live, and what each status means.
---

A **deployment** is one build of one commit, with its own address. Celestack keeps a list of them on each project's **Deployments** tab and on the **Deployments** page for all your projects.

## Production

Your project's **production branch** is the repository's default branch, usually `main`. Each push to it builds the newest commit and, when the build succeeds, makes it live at `https://<project>.celestack.dev`.

To run a database migration first, set a [release command](/guides/release-commands/).

If two builds finish out of order, the older one never replaces the newer one: it stays available at its own address instead.

If GitHub can't reach Celestack at the moment you push, the deployment starts a few minutes later by itself, as long as that commit is still the newest on its branch.

## Previews

A push to **any other branch** builds a preview. Previews get their own address:

```
https://<project>--<id>.celestack.dev
```

where `<id>` is the deployment's 7-character id, shown in the dashboard. Previews use the variables marked **Preview** (see [Environment variables](/guides/environment-variables/)), so they can point at a test database instead of the real one.

Anyone who has a preview's address can open it, unless you make them [private](/guides/private-previews/).

Server apps keep addresses for their 30 most recent deployments; older previews lose theirs.

## Redeploy

Choose **Redeploy** on a project to deploy the newest commit of the production branch again. You need this after changing environment variables or [Tailscale settings](/guides/tailscale/), which apply from the next deployment.

To deploy an **earlier** version again, or one that failed, open its deployment and choose **Redeploy** or **Try again** there, or run `celestack redeploy <id>`. It uses the same commit, or the same uploaded files, with the project's current settings and variables. A production deployment goes live; a preview gets a new address.

### Use the build you have

If an app was built but didn't start, for example because a variable was wrong, there's no need to build it again. Celestack asks, and you choose:

- **Use existing build** starts the app from the build it has, with your current variables and size. It takes seconds.
- **Build again** builds the same commit from the start.

You get this choice for apps with a server (Pulsar and Sirius) while all of these are true:

- The build finished, and is still stored.
- The branch has no newer commit on GitHub. If it has, you're offered that one instead.
- The build settings, repository and production branch are the same.

**Variables used while building** are the exception to watch for. Some frameworks copy them into the pages they build, such as names starting with `NEXT_PUBLIC_` in Next.js. An existing build keeps the old values, so build again after changing those. You're told if variables changed since the build.

`celestack redeploy` uses the existing build if nothing changed, and builds again otherwise. `--reuse` and `--build` decide it yourself. `celestack deploy` always builds.

## Builds in a row

A build machine takes about half a minute to start. After a build it stays for 5 minutes, so if you push again in that time, the next build starts right away. This also works after a build that failed.

Only the same project uses it again, and everything your code left on it is removed first. For projects with a Dockerfile, finished steps are kept, so steps that didn't change aren't run again. If all build machines are in use and another project is waiting, the machine may go earlier.

## Cancel a build

Open a **Queued** or **Building** deployment and choose **Cancel**. The build machine stops at once and the live version doesn't change. A deployment that is already **Going live** finishes, unless its [release command](/guides/release-commands/) is still running.

## How long deployments are kept

Deployments older than 30 days are removed once a day: their files, app image, build log and address. They stay in the project's list as **Not stored**, and redeploying one builds the same commit again.

These are always kept:

- the version production serves
- the 10 newest finished production deployments
- the newest preview of every branch that still exists on GitHub

## Roll back

Open an earlier production deployment and choose **Make live**, or run `celestack rollback`. Production goes back to that version as it was built, with no rebuild. The deployment that production serves is marked **Live** in the list.

After a rollback, production **stays on that version**. New pushes still build, and you can check each one at its own address, but they don't go live. The project's page says so while this lasts. It ends when you:

- choose **Make live** on the newest version,
- deploy the newest commit yourself, with **Redeploy** on the project or `celestack deploy`, or
- choose **Resume automatic deploys**: the live version stays, and the next push goes live as usual.

Static sites and apps that sleep when idle switch straight away, with the variables they were built with. [Sirius](/guides/always-on/) apps start the earlier version first, with today's variables, and switch once it passes its health check; that takes a few minutes if a machine has to start. If it doesn't start, nothing changes and the build log says why.

Server apps keep their 30 most recent deployments ready, so older ones can't go live again this way. Redeploy them instead.

## On GitHub

Each deployment shows up as a **Celestack** check on its commit, linking back to the build log. A failed build marks the check as failed, so you see it in pull requests.

When a branch has an open **pull request**, Celestack also comments on it with the link to the preview. There is one comment per project, updated on every push. Pull requests from forks aren't built.

## Statuses

| Status | Meaning |
| --- | --- |
| **Queued** | Waiting for a [build machine](#builds-in-a-row). At most 3 of your builds wait or run at once. When all machines are busy, people take turns and production goes before previews; the build log says how many go before yours. |
| **Building** | Installing dependencies and running the build. |
| **Going live** | Uploading the site, or starting the server app. |
| **Releasing** | Running your [release command](/guides/release-commands/), before it goes live. |
| **Live** | Finished, and at its address. |
| **Failed** | Something failed. The deployment page says what, with the file and line when the log names them. |
| **Canceled** | Stopped before it finished. |

## How many deployments

The projects you own can start **30 deployments in 24 hours** together, counting pushes (by anyone with access to the repository), redeploys and `celestack deploy`. A push past that still shows up, with the status **Failed** and the message *Not built: you've started 30 deploys in the last 24 hours*; it doesn't count toward the 30. Push again or choose **Redeploy** once the oldest of those 30 is a day old.

If 10 of your builds are already waiting or running, a new push shows up as **Failed** with the message *Not built: 10 builds were already waiting or running*. Choose **Redeploy** when they are done.

If Celestack restarts while a deployment is **Going live**, it picks the deployment up again where it stopped; the build log says so. You don't need to redeploy.

## Watching a build

Open a deployment to see its build log as it is written, and its status change as it moves along. From a terminal:

```sh
celestack deploy            # deploy and stream the build log
celestack logs --build -f   # follow the newest build of this repo's project
```

## Emails

Celestack emails the project's owner when a **production** deploy fails, and when deploys work again after a failure. If you use [your own domain](/guides/domains/), you also get an email when it stops pointing to Celestack.

Turn either kind off under **Emails** in the project's settings, which also lists the last emails. They go to the address of the account you joined with. In a [team](/guides/teams/), its owners and admins and whoever connected the project each get their own.

## When a build fails

The build log shows the error. Common causes:

- **A command fails**: run the same install and build commands locally, with the same Node.js version (22).
- **Wrong output directory** for a static site: check where your build writes its files and set **Output directory** to match.
- **A server app doesn't start**: the build log shows the last lines the app printed before it stopped, and the error repeats the last one, such as a database it can't reach. It must also listen on its [port](/guides/frameworks/#port) on all interfaces (`0.0.0.0`). If it printed another port than the one requests go to, the error says which to set.

## Rename a project

Change the name under **Settings → General**. Owners and admins of the team can do this.

- The app moves to `new-name.celestack.dev` without going offline, and the old address redirects there. Your own domains don't change.
- Existing deployments keep their own addresses. New ones use the new name.
- If a sign-in provider or a webhook has the old address, change it there.
- Folders linked with `celestack` keep working.

A project keeps its last five names, so nobody else can take them. After that, or when the project is deleted, the name is free again.

## Delete a project

Delete it under **Settings → Delete**. The app goes offline at once, and its deployments, variables and domains go with it. About an hour later its stored files and app images are removed too. This can't be undone.

## Change the repository

Choose **Change** next to the repository under **Settings → General**, or **Connect a repository** for a project you deploy from your computer. Celestack reads the new repository and detects its framework.

- What is live stays until the next deployment. Running builds are canceled.
- The production branch becomes the repository's default branch.
- Variables, domains and your own build commands stay. Check the commands under **Settings → Build** if the new repository builds differently.
- Pushes deploy with the GitHub access of whoever made the change.
- Deployments from the old repository can go live again, but not be redeployed.
