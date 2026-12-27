---
title: "How projects run: Polaris, Nova and Orbit"
description: The three ways Celestack runs a project, what each is for, and how to choose.
---

Every project runs in one of three ways. The dashboard shows which one next to **Runs as**; the **i** button there explains them too.

| | Polaris | Nova | Orbit |
| --- | --- | --- | --- |
| Also known as | Static | Serverless | Server |
| What runs | Nothing: finished files | Your code, while there are visitors | Your code, all the time |
| When nobody visits | Always ready | Sleeps, and costs nothing | Keeps running |
| First visit after a quiet time | Immediate | Waits a few seconds for the start | Immediate |
| Busy times | Served close to every visitor | More copies start by themselves | The size you chose |
| Good for | Sites, docs, single-page apps | Websites with a server, APIs | Bots, game servers, WebSockets, timers |
| Available to | Everyone | Everyone | [On request](/guides/always-on/) |

## Polaris (static)

Named after the star that stays in place. Your build writes files, and they are served from close to every visitor. There is no server that could be slow or stop.

Choose it when the build output is all you need: plain HTML, Vite, Angular, Astro or static SvelteKit. See [Static sites](/guides/frameworks/#static-sites).

## Nova (serverless)

A nova lights up suddenly and fades again. Your app starts when a request arrives, gets more copies when it's busy, and sleeps when nobody is there.

It's the default for apps with a server, such as Next.js, Nuxt, Express or anything with a Dockerfile. Work between requests, such as timers, is paused while it sleeps. See [Scaling and spending](/guides/scaling/) for its size and limits.

## Orbit (server)

Something in orbit never stops going round. Your app stays running, with a fixed size, whether or not anyone visits.

Choose it for apps that hold connections open or work between requests. It's [on request](/guides/always-on/) for now. Previews of an Orbit project run on Nova.

## Which one do I get?

When you create a project, **Runs as** offers all three, and Celestack has already picked **Polaris** or **Nova** to suit your framework. Later, **Settings → Build** switches between static and server; it applies from the next deployment. Nova and Orbit can't be swapped after the project is created.
