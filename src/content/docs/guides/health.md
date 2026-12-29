---
title: Health
description: Requests, response times, CPU, memory, copies, crashes and deploys of a server app on one time axis, red where something failed.
---

Open a server app's **Monitoring** tab to see how it is doing. It works for [Pulsar and Sirius](/guides/how-projects-run/) alike, and there is nothing to install.

## Colours

| | |
| --- | --- |
| **Red** | Something failed: requests with a status of 500 or above, a crash, a deploy that didn't work |
| **Amber** | It works, but it came close to trouble: slow answers, little memory left, a busy CPU, a few failed requests |
| **Grey** | Fine |

The same colours mark the app everywhere else: in the sidebar, in the list of projects, on its tabs, in logs, errors and deployments. So you see where to look before you read anything.

The limits are the ones you set for [alerts](/guides/alerts/). A kind of alert you turned off still gets its colour, from the limit new projects begin with.

## The charts

Choose 1 hour, 6 hours, 24 hours, 7 days or 30 days. Each bar is one moment, such as a minute. The number beside a chart is for the whole period: requests in total, the slowest answer, the busiest CPU. Point at a bar, or use the arrow keys, to read all charts at that moment and what was wrong. Rows without anything in the period are left out, and *not measured* means there is no figure, not zero.

- **Status** is red or amber wherever any chart below it is.
- **Requests**, with the failed part in red.
- **Response time**: 1 in 20 requests took longer than this. A sleeping Pulsar app's first request includes its start.
- **CPU** and **memory** of the busiest copy, as a share of what one copy may use. The line is where an alert begins.
- **Copies** that ran. Red where one crashed.

Click a bar, or press Enter on it, to keep it selected, then choose **Open logs** to see what your app logged at that moment: only the problems if something failed. Click it again, or press Escape, to let go.

Marks under the first row show deploys, crashes and changes to settings, so you can see what came just before a problem. **What happened** lists the same in words.

Requests appear within a minute, CPU, memory and copies within about three. They are kept per minute for a day, and per hour for 30 days. Only production counts; previews don't.

A busy app's requests are counted from a sample, so the figures are close rather than exact. Failures are sampled apart from the rest, so that a few of them among many good requests still show.

## Where to look

Below the charts are the answers your app gave, the paths that failed and the slowest paths. Click a path to see its requests in the logs. For the reason, open [Errors](/guides/errors/) or the [logs](/guides/logs/).
