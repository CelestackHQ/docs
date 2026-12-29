---
title: Analytics
description: Visitors, top pages and referring sites for every project, counted at the edge without cookies.
---

Open a project's **Traffic** tab (**Monitoring → Visitors** for server apps) to see who visits its production address. There is nothing to install: Celestack counts requests as they pass through its edge.

## Visits

| | |
| --- | --- |
| **Visitors** | Different people a day. A visitor is a salted hash of the day, the IP address and the browser, so the same person counts once a day and can't be followed from one day to the next. The IP address itself isn't stored. |
| **Page views** | HTML pages loaded by people. Files such as scripts and images, API calls, prefetches and known bots don't count. |
| **Pages, referring sites, countries** | The top 10 of each. A referring site is another site with a link that was followed to yours. |

## Filters

Click a page, a referring site or a country to see only its visits: the totals, the chart and the other lists follow. Click more to narrow it further, and click a filter beside the title to remove it. The address of the page holds the filters, so you can share what you see.

A referring site is known for the page a visitor arrived on, not for the pages they opened after it. So filtering by a site shows where its visitors landed.

Choose 24 hours, 7 days or 30 days. Only production addresses count; previews don't. Requests that [traffic protection](/guides/protection/) turned away aren't visits.

Requests, errors and response times of server apps are on the [Health page](/guides/health/).
