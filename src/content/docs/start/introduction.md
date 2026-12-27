---
title: What is Celestack?
description: How Celestack builds and hosts your projects.
---

Celestack builds your project and puts it on the internet. Connect a GitHub repository and every push deploys, or [deploy a folder from the CLI](/guides/deploy-from-cli/) without GitHub.

## How it works

1. **You sign in with GitHub** and install the Celestack GitHub App on the account or organization that owns your code. You choose which repositories it can see.
2. **You import a repository.** Celestack looks at it and works out the framework, the package manager, and the install and build commands. You can change any of them.
3. **Each push starts a build** on a fresh, short-lived machine. The build log streams to the dashboard as it runs.
4. **The result goes live:**
   - **Static sites**, on *Polaris* (plain HTML, Vite, Angular, Astro, static SvelteKit…) are served from a global edge network.
   - **Server apps**, on *Pulsar* (Next.js, Nuxt, SvelteKit, Astro with the Node adapter, Express, Fastify, Hono, Koa, NestJS…) run as containers that start when requests arrive and stop when they're idle, or stay always on, on [*Sirius*](/guides/always-on/). Any language works with a [Dockerfile](/guides/frameworks/#dockerfile).

See [Polaris, Pulsar and Sirius](/guides/how-projects-run/) for the differences.

## Addresses

| What | Address |
| --- | --- |
| Production | `https://<project>.celestack.dev` |
| A preview deployment | `https://<project>--<id>.celestack.dev` |
| The dashboard | `https://app.celestack.app` |

## Ways to work

- **The dashboard** at [app.celestack.app](https://app.celestack.app): projects, deployments, logs, environment variables and settings. Press <kbd>Ctrl</kbd> <kbd>K</kbd> (<kbd>⌘</kbd> <kbd>K</kbd> on a Mac) to jump anywhere.
- **The [command line](/cli/install/)**: deploy, follow logs and manage variables from your terminal or CI.
- **Git**: push to deploy. You rarely need anything else.
- **No Git at all**: `celestack deploy` uploads a folder. See [Deploy from the CLI](/guides/deploy-from-cli/).

## What it costs

Polaris and Pulsar projects are free, within the [limits](/reference/limits/). Sirius is [by request](/guides/always-on/) and doesn't have a price yet. See [Pricing](https://www.celestack.app/pricing).

Analytics, performance monitoring, autoscaling for servers and scheduled jobs aren't available yet. [What's next](https://www.celestack.app/roadmap) shows what we're working on.
