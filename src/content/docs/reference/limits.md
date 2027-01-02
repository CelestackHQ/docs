---
title: Limits
description: Sizes, timeouts and quotas.
---

## Builds

| | |
| --- | --- |
| Projects | 3 per account, counting those [you connected](/guides/teams/#who-connected-a-project) in any team |
| Deployments started | 30 per account in 24 hours |
| [Deployments kept](/guides/deployments/#how-long-deployments-are-kept) | 30 days; the live one, the 10 newest production ones and each open branch's newest preview for longer |
| Builds waiting or running at once | 3 per account (10 for pushes) |
| Longest build | 30 minutes (each step, such as `docker build`, 15) |
| Longest [release command](/guides/release-commands/) | 30 minutes |
| Build machine | 2 vCPUs, 8 GB memory |
| Node.js | 22 |
| Build log | 20,000 lines per deployment |

## Teams

| | |
| --- | --- |
| Teams you can create | 10 |
| People in a team | 50, counting open invitations |
| Invitations you can send | 20 in 24 hours |
| An invitation works | once, for 7 days |
| [Activity](/guides/teams/#see-who-did-what) | the last 30 days |

## CLI uploads

| | |
| --- | --- |
| Size of an upload | 100 MB compressed |
| An upload address works for | one deployment, within an hour |

## Server apps

| | |
| --- | --- |
| CPU and memory per copy | 1 vCPU and 512 MB, up to [4 vCPU and 8 GB](/guides/scaling/) |
| Running copies | 0 when idle, up to 5; you can allow 20 (previews: 2) |
| Requests at once | 80 per copy; 1 to 1000 |
| Requests from one visitor | 1,200 a minute; [30 to 1,200, or no limit](/guides/protection/) |
| Longest request | 5 minutes; up to 60 |
| Cost | [stops at $10 a month](/guides/scaling/#usage-and-the-monthly-limit); you can set $1 to $20 |
| Port | [one](/guides/frameworks/#port): the one you set, the one your Dockerfile exposes, or 8080 |
| Addresses kept | the 30 most recent deployments |
| Runtime logs | the last 30 days |
| [Scheduled jobs](/guides/scheduled-jobs/) | 20 per project, each at most every 5 minutes and up to 6 hours long |
| Runs of a job kept | the last 200, for 30 days, with the last 2,000 lines of each |
| Kinds of errors kept | 200 per project, for 30 days after they last happened |

## Environment variables

| | |
| --- | --- |
| Variables per project | 100 |
| Size of one value | 16 KB |
| All names and values together | 32 KB |

## Tailscale

| | |
| --- | --- |
| Port forwards per project | 20 |
| Local ports you can't use | the app's own (8080 by default), 1055, 9901 |
| Protocols | TCP (forwards), HTTP and SOCKS5 (proxy); no UDP |

## Tokens

| | |
| --- | --- |
| Tokens per account | 50 |
| Expiry | 90 days unless you choose 30, 365 or never |
| CLI approval link | expires after 10 minutes |
