---
title: Private previews
description: Let only your team open previews, share one with a client, and let automated tests in.
---

Every deployment has an address of its own, like `https://<project>--<id>.celestack.dev`. At first, anyone who has it can open it. To change that, open the project's **Settings**, then **Previews**, and choose **Only the team**. Or run:

```sh
celestack previews --team
```

This covers the address of every deployment, those already there too: pages, files, API routes and WebSockets. Your live site, at `<project>.celestack.dev` and your own domains, always stays open to everyone.

Owners and admins can change this. It takes effect within seconds.

## How your team gets in

Open the preview as usual. If you're signed in to Celestack you go straight through; otherwise you sign in first. Everyone in the project's [team](/guides/teams/) can open previews, except people with the Billing role.

Each preview asks Celestack again after 12 hours. Someone you remove from the team can keep opening a preview they had open until then.

## Share with someone outside the team

Open the deployment and choose **Share**, or run `celestack share <id>`. You get a link that opens this one deployment, for 1 to 90 days, without an account. Anyone who has the link can use it, so send it only to the people it's for.

The link is shown once. To stop it early, choose **End** next to it, in the same dialog or under **Settings**, **Previews**. It stops working within seconds, also for people who already opened it.

## Automated tests

Tests can't sign in. Create a key under **Settings**, **Previews**, or with `celestack previews --new-key`, and send it as a header with each request:

```sh
curl -H "X-Celestack-Preview-Key: $PREVIEW_KEY" https://shop--k3x9q2a.celestack.dev/
```

In Playwright:

```js
use: { extraHTTPHeaders: { 'X-Celestack-Preview-Key': process.env.PREVIEW_KEY } }
```

Playwright then sends the key to every site your pages load something from. If yours load from sites you don't trust with it, use `page.route` to add the header only to your preview's address.

The key opens every private preview of the project. Keep it with your other secrets. Your app never receives it.

## Good to know

- Other services that call a preview, such as payment webhooks, are refused too. If they can send a header, use the key; otherwise, test them against a preview that is open to anyone.
- A page on another site can't show a private preview in a frame or load its files.
- Search engines are asked to leave all previews out, private or not.
