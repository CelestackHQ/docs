---
title: Analytics
description: Visits, top pages and request metrics for every project, counted at the edge without cookies.
---

Open a project's **Analytics** tab to see who visits its production address. There is nothing to install: Celestack counts requests as they pass through its edge.

## Visits

| | |
| --- | --- |
| **Visitors** | Different people a day. A visitor is a salted hash of the day, the IP address and the browser, so the same person counts once a day and can't be followed from one day to the next. IP addresses are never stored. |
| **Page views** | HTML pages loaded by people. Files such as scripts and images, API calls, prefetches and known bots don't count. |
| **Pages, referring sites, countries** | The top 10 of each. A referring site is another site with a link that was followed to yours. |

Choose 24 hours, 7 days or 30 days. Only production addresses count; previews don't.

## Requests

Server apps also show how they answered every request, not only pages:

- **Requests** and **errors**: answers with status 500 or above.
- **Median and 95th percentile response time**, measured at the edge, so it includes the time to reach your app. A sleeping serverless app's first request includes its start.
- **Paths with errors** and the **slowest paths**, to see where to look.
