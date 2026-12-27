---
title: Your own domain
description: Show your project at a domain you own, with HTTPS set up for you.
---

Every project has a default address, `https://<project>.celestack.dev`. You can add up to 10 domains of your own.

## Add a domain

1. Open your project's **Settings → Domains**, enter the domain, such as `www.example.com`, and choose **Add domain**.
2. Where you manage the domain's DNS, add the two records the page shows:

   | Type | What it does |
   |---|---|
   | TXT | Proves the domain is yours. It is different for every project. |
   | CNAME | Points the domain at Celestack. |

3. Wait, or choose **Check now**. Records usually show up within minutes, but some DNS providers take hours.

The domain is live once its status says **Live**. HTTPS is set up and renewed for you, and the domain always shows
your production version, also after a rollback.

Moving a site that is already running elsewhere? Add the TXT record first and change the CNAME once the page says the
domain is yours. The domain may show a security warning for a few minutes while its certificate is made.

## Use example.com and www.example.com

Add `www.example.com` first. Then add `example.com` and choose **Redirects to www.example.com** under **What it does**.

DNS doesn't allow a CNAME on a domain itself, such as `example.com`. Many providers have a way around it, called ALIAS,
ANAME or CNAME flattening. If yours doesn't, use `www` and your provider's own redirect.

## Remove a domain

Choose **Remove** next to it. It stops showing your project at once. Then delete its DNS records too.

Deleting a project also removes its domains.

## From the terminal

```sh
celestack domains add www.example.com
celestack domains add example.com --redirect-to www.example.com
celestack domains check www.example.com
celestack domains ls
celestack domains rm www.example.com
```

## If it isn't working

- **Waiting for DNS**: we can't see the TXT record yet. Check that its name isn't doubled, such as
  `_celestack.www.example.com.example.com`: most providers add your domain by themselves.
- **Almost there**: the domain is yours, but its CNAME doesn't point here yet or its certificate is still being made.
  Remove any other A, AAAA or CNAME records with the same name.
- **Needs attention**: the domain stopped pointing here, or another project already uses it.
