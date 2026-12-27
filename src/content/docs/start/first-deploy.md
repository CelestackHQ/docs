---
title: Deploy your first project
description: From a GitHub repository to a live address in a few minutes.
---

## 1. Sign in

Open [app.celestack.app](https://app.celestack.app) and choose **Continue with GitHub**.

## 2. Give Celestack access to your code

Choose **New project**. If Celestack can't see any repositories yet, choose **Install the GitHub App** and pick the account or organization that owns the code. You can allow all repositories or only some; you can change this later in **Settings → GitHub**.

## 3. Pick a repository

The list shows the repositories the app can see and you can push to, most recently pushed first. Choose **Import** next to one.

You can own up to 3 projects. Celestack checks with GitHub each time: if you lose push access to a repository, you can no longer import it or deploy it.

## 4. Check the settings

Celestack fills these in from what it finds in the repository:

| Setting | What it means |
| --- | --- |
| **Project name** | Becomes the address: `name.celestack.dev`. Lowercase letters, digits and dashes. |
| **Framework** | Decides the defaults below. See [Frameworks and settings](/guides/frameworks/). |
| **Runs as** | *Polaris (static)* serves finished files; *Nova or Orbit (server)* runs your app. A `Dockerfile` in the root directory always means a server. [What the names mean](/guides/how-projects-run/). |
| **Runtime** | For server apps: *Nova* sleeps when idle and costs nothing then; *Orbit* (always on, [on request](/guides/always-on/)) keeps running. |
| **Root directory** | For monorepos: the folder that holds the project's `package.json`. |
| **Install / Build command** | Leave empty to use what was detected. |
| **Output directory** | For static sites: the folder the build writes, such as `dist`. |
| **Environment variables** | Optional. Paste your `.env` file if the build needs one. See [Environment variables](/guides/environment-variables/). |

## 5. Create the project

Choose **Create project**. The first deployment starts straight away; open it from **Deployments** to watch the build log line by line. When it finishes, the address is live.

From now on:

- pushing to the **production branch** (the repository's default branch) updates the live site;
- pushing to **any other branch** creates a [preview](/guides/deployments/#previews) with its own address.

## Next steps

- Add [environment variables](/guides/environment-variables/) for API keys and settings.
- Install the [CLI](/cli/install/) to deploy and follow logs from your terminal.
- If your app needs a private database, [connect it to Tailscale](/guides/tailscale/).
