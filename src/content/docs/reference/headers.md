---
title: Response headers
description: The headers Celestack adds to your site's answers, and how to change them.
---

Every answer from a project carries these headers, on `celestack.dev` and on your own domains.

| Header | Value |
| --- | --- |
| `X-Server` | `Celestack` |
| `X-Celestack-Deployment` | The deployment that answered |
| `X-Celestack-Request-Id` | The request's id, for server apps. [Search the logs](/guides/logs/) for it |
| `X-Celestack-Cache` | For files: `HIT` when it came from the edge's cache, `MISS` when it didn't |
| `X-Robots-Tag` | `noindex`, on a deployment's own address only. It asks search engines to leave [previews](/guides/private-previews/) out |

## Security headers

Celestack adds these unless your app sets the same header itself. Your value always wins.

| Header | Value | What it does |
| --- | --- | --- |
| `Strict-Transport-Security` | `max-age=63072000` | Browsers only use HTTPS for this address, for two years |
| `X-Content-Type-Options` | `nosniff` | Browsers don't guess a file's type |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Other sites see your domain, not the full address of the page |

`Content-Security-Policy` and `X-Frame-Options` aren't added, because the right value depends on your site: a wrong one stops scripts, images or embeds from loading. A server app can set them in its own responses.
