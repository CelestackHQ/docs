---
title: Live logs
description: Follow builds and your app's output as they happen, in the dashboard or the terminal.
---

Celestack streams two kinds of logs live: the **build log** of each deployment, and the **runtime logs** of server apps.

## Build logs

Open any deployment to see its build log. Lines appear as the build writes them, and the status at the top changes as the deployment moves from *Queued* to *Building*, *Deploying* and *Ready*. Scroll up to read earlier output; scroll back to the bottom to follow again.

From a terminal:

```sh
celestack deploy                                # deploy and stream the build
celestack logs --build -f                       # follow the newest build
celestack logs --build --deployment <id>        # a particular deployment
```

Build logs keep up to 20,000 lines per deployment. Colour codes and progress bars are cleaned up so the log stays readable.

## Runtime logs

Server apps have a **Logs** tab: what your app prints, and every request it serves. Static sites don't run code of their own, so they have no runtime logs.

Each line is tagged:

| Tag | What it is |
| --- | --- |
| `out` | Printed by your app to standard output, such as `console.log` |
| `err` | Printed to standard error, such as `console.error` |
| `req` | A request: method, path, status and how long it took |
| `sys` | From Cloud Run itself, such as starting and stopping |

Lines appear a few seconds after your app writes them. Use the tabs to show **Output**, **Requests** or **Problems** (errors and warnings, 4xx and 5xx responses), search the text, and choose how far back to start, up to 24 hours. **Pause** stops new lines arriving while you read.

If your app logs JSON with a `message` field, the message is shown; other JSON is shown as it is.

From a terminal:

```sh
celestack logs                 # the last hour
celestack logs --since 6h      # further back (up to 24h)
celestack logs -f              # keep following new lines
```

## When the connection drops

The dashboard and the CLI reconnect by themselves and carry on from the last line they had, without repeating any. A browser tab you aren't looking at stops following, and catches up when you come back.
