---
title: Tokens and CI
description: Use the CLI and the API from CI systems with tokens.
---

A **token** lets a program act as you: the CLI on each of your computers has one, and you can create more for CI. Manage them under **Settings → Tokens and CLI** in the dashboard.

## Create a token for CI

1. Open **Settings → Tokens and CLI**.
2. Give it a name you'll recognise, such as *GitHub Actions*, and choose when it expires: after 30, 90 or 365 days, or never.
3. Choose **Create token** and copy it. It starts with `cst_` and is shown **only once**.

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

A token can do what you can do with projects, deployments, logs and environment variables. It can't create, list or approve other tokens; that needs you signed in to the dashboard.

## Revoke

Choose **Revoke** next to a token. Programs using it are signed out immediately. `celestack logout` revokes the token of the computer it runs on.

## Keep tokens safe

- Never commit a token to a repository.
- Prefer tokens that expire.
- You can have up to 50 at a time.

## The HTTP API

The dashboard and the CLI use the same API. Send a token as a bearer token:

```sh
curl -H "Authorization: Bearer $CELESTACK_TOKEN" https://app.celestack.app/v1/projects
```
