---
title: Tokens and CI
description: Use the CLI and the API from CI systems with tokens.
---

A **token** lets a program act as you: the CLI on each of your computers has one, and you can create more for CI. Manage them under **Settings → Tokens and CLI** in the dashboard.

## Create a token for CI

1. Open **Settings → Tokens and CLI**.
2. Give it a name you'll recognise, such as *GitHub Actions*, and choose when it expires: after 30, 90 (the default) or 365 days, or never.
3. Choose what it **can** do and for which **project**. For CI, *Deploy* and one project is usually enough.
4. Choose **Create token** and copy it. It starts with `cst_` and is shown **only once**.

Store it as a secret in your CI system, then set it as `CELESTACK_TOKEN`:

```yaml
# .github/workflows/deploy.yml (example)
- run: curl -fsSL https://app.celestack.app/cli/install.sh | sh
- run: ~/.local/bin/celestack deploy storefront
  env:
    CELESTACK_TOKEN: ${{ secrets.CELESTACK_TOKEN }}
```

Or sign the CLI in with it once:

```sh
celestack login --with-token < token.txt
```

## What a token can do

| | Read only | Deploy | Full access |
| --- | --- | --- | --- |
| See projects, deployments, logs, domains and usage | Yes | Yes | Yes |
| Deploy, redeploy, cancel and roll back | No | Yes | Yes |
| See the names of environment variables | Yes | Yes | Yes |
| Read, set and delete their values | No | No | Yes |
| Create, change and delete projects, domains and teams | No | No | Yes |

A token never does more than you can: your [role](/guides/teams/) in the team still counts. No token can create or list tokens, or change how you sign in; that needs you signed in to the dashboard.

A token for **one project** finds nothing else: other projects don't exist for it. It keeps working when the project is renamed, and goes when the project is deleted. The first deployment of a new project needs a token with full access for all projects, because it creates the project.

The CLI on your own computer gets full access. Tokens made before December 28, 2026 have it too.

:::caution
Whoever can deploy an app can make it print its own variables. Give a deploy token only to systems you trust with that project.
:::

## Revoke

Choose **Revoke** next to a token. Programs using it are signed out immediately. `celestack logout` revokes the token of the computer it runs on.

## Keep tokens safe

- Never commit a token to a repository.
- Prefer tokens that expire, for one project, and with the least access that works.
- You can have up to 50 at a time.

## The HTTP API

The dashboard and the CLI use the same API. Send a token as a bearer token:

```sh
curl -H "Authorization: Bearer $CELESTACK_TOKEN" https://app.celestack.app/v1/projects
```
