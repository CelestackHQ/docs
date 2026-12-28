---
title: Alerts
description: Get an email when your server app is down, failing or slow, and when it works again.
---

Celestack looks at every live server app ([Pulsar and Sirius](/guides/how-projects-run/)) once a minute. When something is wrong you get **one email when it starts and one when it is over**, however long it lasts and however many things break at once.

Choose what counts in the project's **Settings → Alerts**. The same page lists the alerts of the last 90 days. While one lasts, the project's overview says so too.

## What counts

| | Alert when | To begin with |
| --- | --- | --- |
| **It doesn't answer** | We open a page of your app three times in a row and get no answer within 30 seconds, or a status of 500 or above | On for Sirius, off for Pulsar |
| **Requests fail** | At least this share of your visitors' requests got a status of 500 or above | 5% |
| **It is slow** | 1 in 20 requests took longer than this, for 5 minutes | 3 seconds |

The last two look at the last 5 minutes of traffic, and need at least 20 requests in them, 5 of them failed for *Requests fail*. So one error at night on a quiet site alerts nobody.

An alert is over after five good minutes in a row.

## The page we open

By default that is the app's health check path, or `/`. Any status below 500 is fine, also a redirect or a page that asks to sign in. For an API, choose a path that touches what matters, such as the database.

- **Sirius** apps are checked every minute.
- **Pulsar** apps every 5 minutes, and every minute once a check failed. A check wakes a sleeping app, which counts towards its [spending](/guides/scaling/), so it is off until you turn it on. Without it, a Pulsar app alerts when your visitors' requests fail.

The checks appear in your app's logs with the user agent `CelestackCheck/1.0`. They aren't counted in **Traffic**.

## Who gets the emails

The same people as for failed deploys: whoever connected the project, and the owners and admins of its team. Turn them off in **Settings → Emails**; alerts are then only listed.

A paused app, or one stopped by its monthly limit, raises no alerts. [Reaching that limit](/guides/scaling/) and [new kinds of errors](/guides/errors/) have emails of their own.
