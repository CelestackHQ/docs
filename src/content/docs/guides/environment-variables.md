---
title: Environment variables
description: Settings and secrets for builds and running apps, kept encrypted.
---

Environment variables hold API keys, database addresses and other settings that shouldn't live in your code. Add them while creating a project, so the first build has them, or later under the project's **Settings → Variables**. In both places you can paste a whole `.env` file. From a terminal, use [`celestack env`](/cli/commands/#env).

## Where they're used

Each variable is used in **production**, **preview**, or both. They're available:

- **during the build**, so frameworks can inline public values (for example `NEXT_PUBLIC_…` or `VITE_…`);
- **in the running app**, for server apps.

:::caution
Values your framework inlines into client-side code are visible to anyone who loads your site. Only give public values the prefixes your framework exposes to the browser.
:::

## Changes apply from the next deployment

Adding, changing or deleting a variable doesn't touch what's already running. [Redeploy](/guides/deployments/#redeploy) to use the new values.

## Names

- Letters, digits and underscores, not starting with a digit, up to 255 characters.
- Set by Celestack, so you can't use them: `PORT`, `K_SERVICE`, `K_REVISION`, `K_CONFIGURATION`, `PATH`, `HOME`, `USER`, `HOSTNAME`, `CI`, and names starting with `CELESTACK`, `X_GOOGLE_`, `CLOUD_RUN_` or `GOOGLE_CLOUD_`.

## Limits

- 100 variables per project;
- 16 KB per value;
- 32 KB for all names and values together.

## Security

Values are encrypted before they are stored, and only you can read them. They're decrypted only to hand them to your build and your app.

Build logs show `***` where a secret value would be. Left readable are values shorter than 8 characters, plain words, numbers and site addresses, and variables whose prefix makes them public, like `NEXT_PUBLIC_` or `VITE_`. What your **running app** prints is shown as it is, so don't log secrets there. With a Dockerfile, see [Variables in a Dockerfile](/guides/frameworks/#variables-in-a-dockerfile).

## Local development

Pull the variables into a file your framework loads:

```sh
celestack env pull             # production values into .env.local
celestack env pull --preview   # the preview values instead
```

The file is created readable only by you. Add it to `.gitignore`.
