---
title: Install and sign in
description: Install the celestack command and sign it in to your account.
---

The `celestack` command deploys, follows logs and manages environment variables from your terminal. It's a single program with nothing else to install.

## Install

**macOS and Linux:**

```sh
curl -fsSL https://app.celestack.app/cli/install.sh | sh
```

This downloads the right build for your computer, checks it against its published checksum, and puts it in `~/.local/bin`. Set `CELESTACK_INSTALL_DIR` to install somewhere else. If `~/.local/bin` isn't on your `PATH`, the installer tells you what to add.

**Windows:** download [celestack.exe](https://storage.googleapis.com/celestack-cli-downloads/celestack-windows-amd64.exe) and put it in a folder on your `PATH`.

Check it works:

```sh
celestack --version
```

To update, run the install command again.

## Sign in

```sh
celestack login
```

Your browser opens a page in the dashboard showing a code such as `BCDF-2345`. Check it matches the one in your terminal and choose **Approve**. The terminal finishes signing in by itself. The approval link expires after 10 minutes.

On a computer without a browser, such as a server over SSH:

```sh
celestack login --no-browser
```

prints the link to open on another device.

Each computer you sign in on gets its own token, listed under **Settings → Tokens** in the dashboard. Revoke one there to sign that computer out.

```sh
celestack whoami   # who you're signed in as
celestack logout   # sign out and revoke this computer's token
```

## Which project?

Inside a clone of a repository you've imported, commands work on that project without naming it, including from a sub-folder of a monorepo. Elsewhere, name it:

```sh
celestack logs storefront
celestack deploy -p storefront
```

## Settings

| Variable | Effect |
| --- | --- |
| `CELESTACK_TOKEN` | Use this token instead of the saved sign-in (for CI) |
| `CELESTACK_API` | Talk to another Celestack server (default `https://app.celestack.app`) |
| `NO_COLOR` | Turn off colours |

The sign-in is saved in your user configuration folder (`~/.config/celestack-cli/auth.json` on Linux), readable only by you.
