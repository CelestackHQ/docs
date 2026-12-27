---
title: Errors
description: See what goes wrong in your server app, how often, and since which deployment.
---

**Logs → Errors** in a server app's project collects the errors and crashes in its logs. You don't add anything to your code. Alike errors are counted together as one, and new ones appear within two minutes.

For each error you see the message, the line of your own code it came from, how often it happened, the full text of the last one, and **the deployment it first happened in**. **Logs around it** opens the logs at that moment.

## What counts as an error

- **Stack traces** printed to standard error, such as an uncaught exception or `console.error(err)`. JavaScript, Python, Go and Java traces are recognised.
- Lines on standard error that begin with `error`, `fatal` or `critical`.
- **JSON log lines** with an error level: `"level": "error"`, `"severity": "ERROR"`, or pino's `50` and above.
- **Crashes**: the app stopped with an exit code, or ran out of memory.

A failed request (5xx) that logs nothing isn't an error here. Find those in the logs under **Requests** with status **5xx**.

Two errors are the same when they have the same message and come from the same function and file. Numbers, IDs and email addresses in the message don't count.

:::note
If your build shortens names (minifies), the file and function shown are the built ones. Turn off minification for server code, or run Node.js with `--enable-source-maps` and ship the maps, to see your own.
:::

## Fixed and ignored

- **Mark as fixed** once you've deployed a fix. If it happens again, it opens by itself and you get an email.
- **Ignore** an error you don't mind. It is still counted, under **Ignored**.

Errors that haven't happened for 30 days are removed, like the logs they came from.

## Emails

You get an email when production fails in a way it hasn't before, or a fixed error comes back: at most one an hour per project, with several errors together. Errors in previews are listed without an email. Turn these off in **Settings → Emails**.

## From a terminal

```sh
celestack errors                    # open errors
celestack errors <id>               # one in full
celestack errors --fixed <id>       # or --ignore, --reopen
```
