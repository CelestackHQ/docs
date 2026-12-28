---
title: Commands
description: Every celestack command and its options.
---

Every command accepts `-h` for help. Commands that work on a project take its name as an argument or with `-p`, and otherwise use the project of the repository you're in.

## projects

```sh
celestack projects    # or: celestack ls
```

Lists the projects of all your teams, with their status and address.

## teams

```sh
celestack teams
```

Lists your teams and your role in each. See [Teams](/guides/teams/).

## deploy

```sh
celestack deploy [project]
```

In a folder you deploy from the CLI, uploads the files and deploys them; the first time, it offers to create a project. See [Deploy from the CLI](/guides/deploy-from-cli/).

For a project imported from GitHub, builds the newest commit on the production branch instead.

It streams the build log, and exits with an error if the deployment fails, so you can use it in scripts.

| Option | |
| --- | --- |
| `--new NAME` | Create a project called NAME from this folder and deploy it |
| `--team NAME` | With a new project: the team to put it in, instead of your personal space |
| `--sirius` | With a new project: run it on [Sirius](/guides/always-on/), which never stops, instead of Pulsar |
| `--preview` | Deploy the folder to a preview address instead of production |
| `--upload` | Deploy the folder's files to a project imported from GitHub |
| `-m`, `--message` | Describe the deployment (default: the last Git commit) |
| `--dir PATH` | Deploy another folder |
| `--no-wait` | Start the deployment and return straight away |

## deployments

```sh
celestack deployments [project]
celestack deployments -a        # every project
```

Lists recent deployments with status, branch, commit and age.

## previews

```sh
celestack previews [project]
```

Shows who can open the project's previews and which share links work. See [Private previews](/guides/private-previews/).

| Option | |
| --- | --- |
| `--team` | Only the project's team can open previews |
| `--public` | Anyone who has a preview's address can open it |
| `--new-key` | Make the key for automated tests. It replaces the one before |
| `--end-key` | End the key for automated tests |

## share

```sh
celestack share <id>            # works for 7 days
celestack share <id> --days 30  # up to 90
```

Makes a link that opens one deployment for anyone you send it to, without an account.

## rollback

```sh
celestack rollback              # back to the version before the live one
celestack rollback <id>         # to a deployment you choose
celestack rollback --resume     # let new pushes go live again
```

Puts an earlier production version live without a rebuild. New pushes then build without going live until you say so. See [Roll back](/guides/deployments/#roll-back).

## redeploy

```sh
celestack redeploy <id>
```

Builds an earlier deployment's commit or files again. IDs are in `celestack deployments`. Add `--no-wait` to return straight away.

## logs

```sh
celestack logs [project]
```

Shows a server app's runtime logs: its output and the requests it served. See [Logs and search](/guides/logs/).

| Option | |
| --- | --- |
| `-f`, `--follow` | Keep printing new lines as they arrive |
| `--since 6h` | How far back to start, such as `30m`, `6h` or `7d`, up to `30d` (default `1h`) |
| `-s`, `--search TEXT` | Only lines with this text, or of this request ID |
| `--status 5xx` | Only requests with this status, such as `404` or `5xx` |
| `--requests` | Only requests |
| `--problems` | Only errors, warnings and failed requests |
| `--build` | Show the newest deployment's build log instead |
| `--deployment <id>` | Only this deployment's lines, or with `--build` its build log |

## errors

```sh
celestack errors                    # open errors of a server app
celestack errors <id>               # one in full
celestack errors --fixed <id>       # or --ignore, --reopen
```

See [Errors](/guides/errors/).

## open

```sh
celestack open [project]
celestack open -d        # the project's dashboard page instead
```

Opens the live site in your browser.

## scale

```sh
celestack scale [project]                  # show how a server app runs
celestack scale --memory 1024 --max 10     # change it, without a rebuild
```

| Option | |
| --- | --- |
| `--cpu` | vCPU per copy: 1, 2 or 4 |
| `--memory` | Memory per copy, in MB |
| `--min` | Copies kept ready while nobody visits; they cost money all the time |
| `--max` | The most copies at once |
| `--requests` | Requests one copy handles at once |
| `--timeout` | Seconds after which a request is ended |
| `--port` | Where the app [listens](/guides/frameworks/#port); 0 for the port its Dockerfile exposes, or 8080 |

[Always-on](/guides/always-on/) apps take only `--cpu`, `--memory` and `--port`. See [Scaling and spending](/guides/scaling/).

## usage

```sh
celestack usage [project]       # what a server app cost this month
celestack usage --limit 20      # stop it at $20 a month
```

## pause, resume

For server apps.

```sh
celestack pause [project]     # stop it
celestack resume [project]    # start it again
```

| Flag | |
| --- | --- |
| `--no-wait` | With `resume` of an always-on app: return at once |

## env

Changes apply from the next deployment. See [Environment variables](/guides/environment-variables/).

```sh
celestack env ls [project]              # names; add --reveal to show values
celestack env add NAME [VALUE]          # add or replace
celestack env rm NAME                   # delete
celestack env pull [file]               # write a .env file (default .env.local)
```

`env add` reads the value from standard input when you don't give one, which keeps secrets out of your shell history:

```sh
celestack env add DATABASE_URL < secret.txt
celestack env add SENTRY_DSN --preview=false     # production only
```

| Option | |
| --- | --- |
| `--production=false` / `--preview=false` | (add) Leave the variable out of production or preview deployments |
| `--reveal` | (ls) Show values |
| `--preview` | (pull) Pull the preview values instead of production |
| `--force` | (pull) Overwrite an existing file |

## login, logout, whoami

See [Install and sign in](/cli/install/#sign-in) and [Tokens and CI](/cli/tokens/).

## completion

```sh
celestack completion bash   # also zsh, fish, powershell
```

Prints a shell completion script. Follow `celestack completion <shell> -h` to install it.
