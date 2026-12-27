---
title: Logs and search
description: Follow builds and your app's output as they happen, and search the last 30 days.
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
| `sys` | From Celestack itself, such as starting and stopping |

Lines appear a few seconds after your app writes them. **Pause** stops new lines arriving while you read.

Select a line's time to see its details: the exact moment, the deployment, the request ID, and all fields if your app logs JSON. JSON lines show their `message` or `msg` field; the `level` of loggers such as pino and winston marks errors and warnings.

### Search and filter

Logs are kept for **30 days**. Combine any of these; new lines keep arriving if they match:

- **Output**, **Requests** or **Problems** (errors, warnings, and 4xx and 5xx responses)
- a time range, from the last 15 minutes to 30 days
- one deployment
- for requests, the status: 2xx, 3xx, 4xx or 5xx
- text anywhere in a line, whatever its case, JSON fields included

The page's address keeps your search, so you can send it to someone who can open the project. **Lines around it**, in a line's details, shows the ten minutes before that moment. The download button saves the lines on screen as a text file.

A search over a long time can come in parts. **Search further back** goes on from where it stopped.

From a terminal:

```sh
celestack logs                                   # the last hour
celestack logs -f                                # keep following new lines
celestack logs --search "card declined" --since 7d
celestack logs --status 5xx --since 24h
celestack logs --problems --deployment <id>
```

## Request IDs

Every request to a server app has an ID. The visitor gets it in the `x-celestack-request-id` response header and on Celestack's own error pages; your app gets it in the request header of the same name. Search the logs for an ID to find that request.

Print the header in your own log lines and the same search finds those too:

```js
console.log(req.headers['x-celestack-request-id'], 'payment failed');
```

If a request arrives with a valid `traceparent` header, its trace ID is used as the request ID, so your own tracing and these logs use the same one.

## When the connection drops

The dashboard and the CLI reconnect by themselves and carry on from the last line they had, without repeating any. A browser tab you aren't looking at stops following, and catches up when you come back.
