---
title: Traffic protection
description: Stop floods, block addresses and countries, and keep AI crawlers and scanners away from your project.
---

Celestack looks at every request before it reaches your project. What it turns away doesn't wake your app, and doesn't count towards your [usage](/guides/scaling/#usage-and-the-monthly-limit).

Two things are on for every app with a server, without setting anything up:

- **One visitor can make 1,200 requests a minute.** More than that get a 429, "Too many requests".
- **In a flood, new visitors do a browser check**, and programs are asked to wait. That starts at about 300 requests a second in one part of the world, and ends when the flood does.

Files that Celestack serves itself, such as [Polaris](/guides/how-projects-run/) sites and an app's static files, don't count towards either. For those one visitor can make 6,000 requests a minute.

Owners and admins can change the rules in **Settings → Protection**. A change applies at every address of the project within about 10 seconds.

## Under attack

Choose **Turn on for 1 hour**, **For 1 day** or **Until I turn it off** under **Browser check**. Every visitor then sees "One moment" while their browser solves a small sum. It usually takes less than a second and asks nothing of them. They see it once in 12 hours.

While it is on, search engines and other programs can't read the site. Search engines are told to come back later.

Programs that call your app, such as payment webhooks and mobile apps, can't do the check. List their paths under **Paths without the check**:

| Path | Covers |
| --- | --- |
| `/api/webhooks/stripe` | Only this path |
| `/api/webhooks/*` | `/api/webhooks` and everything below it |

Your own [alerts](/guides/alerts/) keep working: Celestack's checks of your app get past it. A service of someone else's that watches your site doesn't, so add its addresses to **Always let in**.

The check stops most floods, not an attacker who runs many real browsers. For those, combine it with a lower limit and blocks.

## Limits and blocks

| | |
| --- | --- |
| **Requests from one visitor** | 30 to 1,200 a minute, or no limit. Apps with a server only |
| **Keep AI crawlers out** | Those that say who they are, such as GPTBot, ClaudeBot and Bytespider. Search engines stay welcome |
| **Stop scans for holes** | Requests for files such as `/.env`, `/.git` and `/wp-login.php` get a 404. Leave it off for WordPress |
| **Blocked countries** | Going by the visitor's address. The Tor network is in the list too |
| **Blocked addresses** | Up to 200 addresses or networks, such as `203.0.113.7`, `198.51.100.0/24` or `2001:db8::/32` |
| **Always let in** | Up to 200 that are never blocked, limited or checked |

An office, a school or a mobile network can look like one visitor. Choose a limit well above what one person needs.

Limits are counted roughly, and separately in each part of the world, so a visitor can get a little more than the number you chose. They protect your app from floods. To count exactly, for example calls to a paid API, count in the app.

The same rules apply to [previews](/guides/private-previews/), except the browser check.

## See what was turned away

The same page shows the last 24 hours: how many requests were turned away, why, what they asked for, and which addresses sent the most. **Block** keeps one of those out from then on. For an IPv6 visitor it blocks their network, as one visitor has countless addresses there.

New figures take about a minute to show. In a flood they are close estimates; otherwise they are exact.

The addresses of requests that were turned away are kept so that you can see them here. Visitors who get in aren't stored by address: see [Analytics](/guides/analytics/).

## What a visitor gets

| Status | Why |
| --- | --- |
| 403 | A blocked address, country or AI crawler, or a program during a browser check |
| 404 | A scan for holes |
| 429 | Too many requests. `Retry-After` says how long to wait |
| 503 | The browser check. Browsers go on by themselves |
