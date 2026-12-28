---
title: Scaling and spending
description: Choose the size and number of copies of a server app, and the most it may cost in a month.
---

An app on [Pulsar](/guides/how-projects-run/) (serverless) runs as **copies** of the same container. Copies start as requests arrive and stop when nobody visits. You choose how big a copy is, how many may run, and how much the app may cost in a month.

These settings are for Pulsar apps, the default. For apps that never sleep, see [Sirius](/guides/always-on/).

## Size and copies

Open the project's **Settings → Size and copies**, or use `celestack scale`:

```sh
celestack scale                          # show how it runs
celestack scale --memory 1024 --max 10
```

| Setting | Choices | Default |
| --- | --- | --- |
| CPU per copy | 1, 2 or 4 vCPU | 1 |
| Memory per copy | 512 MB to 8 GB (at most 4 GB with 1 vCPU, at least 2 GB with 4 vCPU) | 512 MB |
| Most copies at once | up to 20 | 5 |
| Copies kept ready | 0 to 10 | 0 |
| Requests per copy | 1 to 1000 | 80 |
| Longest request | up to 3600 seconds | 300 |
| [Port](/guides/frameworks/#port) | 1 to 65535 | the one your Dockerfile exposes, or 8080 |

New settings reach the live version without a rebuild. The old copies keep serving until the new ones answer, so there is no downtime. If the app can't start with them, the old ones stay and Settings says why.

Previews use the same size, with at most 2 copies and none kept ready.

:::caution
Every copy opens its own database connections. Before you allow more copies, check that copies × connections per copy stays below what your database accepts.
:::

## Avoid the slow first visit

An app that has been idle needs a few seconds to start for the first visitor. To avoid that, keep one copy ready:

```sh
celestack scale --min 1
```

A copy kept ready costs money all the time, about $10 a month for the default size. Settings shows the amount for yours before you save, and it counts toward the monthly limit.

## Usage and the monthly limit

**Settings → Spending**, or `celestack usage`, shows an estimate of what the app cost this month, previews included: CPU time, memory, requests and data sent. The figures are a few minutes behind.

Each project has a monthly limit, **$10** unless you change it:

```sh
celestack usage --limit 20
```

- You get an email at 50% and 80%, and when the app is stopped at 100%. You can turn these off in **Settings → Emails**.
- At the limit the app **stops answering** at every address, previews too. Visitors see that it is paused.
- It starts again when you raise the limit, or by itself when the new month begins (UTC).
- You also get an email if the app suddenly uses much more than usual. That one only warns; it doesn't stop anything.

Because the figures are a few minutes behind, a very busy app can go slightly over its limit before it stops.

For a [Sirius](/guides/always-on/) app the limit covers only its previews: the live app isn't counted and keeps running. Polaris (static) projects have no limit to set.

## Pause an app

**Pause** in Settings, or `celestack pause`, stops the app and its previews until you resume it. New pushes still build.
