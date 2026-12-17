---
title: Limits
description: Sizes, timeouts and quotas.
---

## Builds

| | |
| --- | --- |
| Projects | 3 per account |
| Deployments started | 30 per account in 24 hours |
| Builds waiting or running at once | 3 per account (10 for pushes) |
| Longest build | 30 minutes (each step, such as `docker build`, 15) |
| Build machine | 2 vCPUs, 8 GB memory |
| Node.js | 22 |
| Build log | 20,000 lines per deployment |

## CLI uploads

| | |
| --- | --- |
| Size of an upload | 100 MB compressed |
| An upload address works for | one deployment, within an hour |

## Server apps

| | |
| --- | --- |
| CPU and memory | 1 CPU, 512 MB per running copy |
| Running copies | 0 when idle, up to 2 |
| Requests at once | 80 per copy |
| Longest request | 5 minutes |
| Port | `PORT`, which is 8080 |
| Addresses kept | the 30 most recent deployments |
| Runtime logs | the last 24 hours |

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
| Local ports you can't use | 8080, 1055, 9901 |
| Protocols | TCP (forwards), HTTP and SOCKS5 (proxy); no UDP |

## Tokens

| | |
| --- | --- |
| Tokens per account | 50 |
| CLI approval link | expires after 10 minutes |
