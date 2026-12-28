---
title: Sirius (always on)
description: Run a server app all the time, at the size you choose, and pause it when you don't need it.
---

By default a server app runs on [Pulsar](/guides/how-projects-run/) and **sleeps when idle**: it starts on the first request and costs nothing while nobody uses it. That suits websites and APIs.

Some apps must keep running between requests: a bot, a game server, an app that holds sessions or WebSocket connections open, or one that does work on a timer. Those belong on **Sirius**.

:::note
Sirius is **on request** for now. When you create a project, **Sirius** shows *On request*: choose **Ask for Sirius**, say what the app is, why it needs to stay on and how much memory it needs, and send it. Once it's approved you can pick **Sirius** for new projects.
:::

## Turn it on

Choose **Sirius** under **Runs as** when you create the project, and pick a size. The runtime is fixed once the project exists; to switch, delete the project and import the repository again.

To change the size later, open the project's **Settings → Size and copies**, pick a size and save. The live version moves straight away, without a rebuild. The old copy keeps serving until the new one answers, so there is no downtime.

Previews still sleep when idle; only production runs on Sirius.

## Sizes

Each copy of the app gets a fixed share of a machine:

| Size | Memory | CPU |
| --- | --- | --- |
| Extra small | 256 MB | 0.25 vCPU |
| Small (default) | 512 MB | 0.5 vCPU |
| Medium | 1 GB | 1 vCPU |
| Large | 2 GB | 1 vCPU |
| Custom | 128–3700 MB | 0.1–2 vCPU |

- **Memory is a hard limit.** An app that uses more is stopped and restarted. The runtime logs then say it ran out of memory; choose a bigger size.
- **CPU is a share.** The app can't use more than its size, but it isn't stopped for trying.

You never pick or manage a machine. Celestack puts the app on a machine with room, starts a new one when none has room, and deletes machines that have nothing left to run.

## What your app needs

- **Listen on its [port](/guides/frameworks/#port)** on `0.0.0.0`, as on Pulsar.
- **Answer the health check.** A new copy takes traffic once it answers. By default any answer on the port counts; set **Health check path** (such as `/healthz`) to wait until that path answers with a status below 400.
- **Keep data in a database.** The disk is temporary: files you write are gone after a pause, a move or a redeploy.

If the app crashes it is restarted, and the runtime logs say so. If it keeps crashing before it ever answers, the deployment fails with the reason and the previous version keeps running.

## Pause and resume

**Pause** (on the project's overview or in Settings, or `celestack pause`) stops the app. Its address shows *This app is paused*. A machine left with nothing to run is deleted, so a paused app costs nothing.

**Resume** (or `celestack resume`) starts the newest production version again. It takes a few seconds, or about two minutes when a machine has to start first. New pushes still build while an app is paused, so Resume starts the latest one.

## What works the same

[Environment variables](/guides/environment-variables/), [live logs](/guides/logs/) and [Tailscale](/guides/tailscale/) work as they do for apps that sleep when idle. The app can also send and receive UDP on the internet (outbound), which some protocols need.

## Security

Apps of different people can share a machine, so each one runs in its own [gVisor](https://gvisor.dev) sandbox with its own memory and CPU limits. Apps can't reach each other, and the machines accept no connections from the internet: requests arrive only through Celestack, over an encrypted tunnel.
