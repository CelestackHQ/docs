---
title: Connect to Tailscale
description: Let a server app reach the database and devices on your own Tailscale network, without exposing them to the internet.
---

Server apps can join **your own Tailscale network** (your *tailnet*). Your app can then reach a database on your machine, a home server or office devices, just as your laptop does on Tailscale, while none of them is exposed to the internet.

Each project joins only the tailnet of the key you give it, and reaches only what your Tailscale access rules allow. Celestack has no access to your tailnet beyond that key.

## How your app reaches the tailnet

Cloud Run doesn't let apps create the network device Tailscale normally uses, so Celestack runs a small Tailscale helper beside your app. It gives your app two ways in:

| | How the app uses it | Use it for |
| --- | --- | --- |
| **Port forwards** | Connect to `localhost:<port>`; the connection comes out at a tailnet device's port | Databases (Postgres, MySQL, Redis), MQTT, SSH, anything over TCP |
| **Proxy** | Ordinary HTTP requests to `http://<device>:<port>`, by tailnet name | Web pages and APIs on your devices |

UDP isn't supported.

## 1. Allow it in your tailnet's access controls

In the Tailscale admin console, open **Access controls**. Add a tag for Celestack apps, and a rule saying what they may reach. Keep it as narrow as you can: only the devices and ports your app needs.

```json
"tagOwners": {
  "tag:celestack": ["autogroup:admin"]
},
"grants": [
  { "src": ["tag:celestack"], "dst": ["my-database"], "ip": ["5432"] }
]
```

To reach devices that don't run Tailscale, such as a printer at home, share their network range from a [subnet router](https://tailscale.com/kb/1019/subnets) and allow that range in the rule.

## 2. Create a key

You need **one** of these, from your own Tailscale account:

| | **OAuth client secret** (recommended) | **Auth key** |
| --- | --- | --- |
| Where | **Settings → OAuth clients → Generate**. Give it the **Auth Keys** write scope and the tag `tag:celestack`. | **Settings → Keys → Generate auth key**. Turn on **Reusable** and **Ephemeral**, and choose the tag. |
| Looks like | `tskey-client-…` | `tskey-auth-…` |
| Expires | Never | After at most 90 days |

An OAuth client shows a client ID and a secret: Celestack only needs the **secret**. You don't register anything with Celestack, unlike signing in with Google or GitHub.

The key has to be reusable because every running copy of your app joins on its own, including the extra copies Cloud Run starts when traffic grows, and preview deployments.

## 3. Connect the project

Open your project's **Settings** tab and find **Tailscale**:

1. Paste the key.
2. Check **Tags**: `tag:celestack` unless you chose another.
3. Add a **port forward** for each database or other non-web service, for example `5432 → my-database : 5432`.
4. Leave **Send HTTP requests through the tailnet** on to reach web pages and APIs by name.
5. Choose **Connect**, then **Redeploy**.

Settings apply from the next deployment.

## 4. Use it in your app

A database through a port forward:

```sh
DATABASE_URL=postgres://app:secret@localhost:5432/app
```

A device's web API through the proxy:

```js
const res = await fetch('http://home-assistant:8123/api/states');
```

With the proxy switch on, Celestack sets `HTTP_PROXY`, `HTTPS_PROXY` and `ALL_PROXY` (and `NODE_USE_ENV_PROXY=1`, so Node's `fetch` follows them). Requests to tailnet devices go over Tailscale; everything else goes straight to the internet as before. Variables you set yourself with the same names win.

With the switch off, the proxy is still at `$CELESTACK_TAILNET_PROXY` (`http://127.0.0.1:1055`, HTTP and SOCKS5) for code that asks for it.

## In your tailnet

Each running copy of your app joins as `celestack-<project>`, and preview deployments as `celestack-<project>-preview`. They're *ephemeral*: they leave the tailnet soon after the copy stops, so they don't pile up in your device list.

## Check it's working

Open the project's **Logs** tab (or run `celestack logs -f`) after deploying. The helper's lines start with `tailscale:`:

```
tailscale: connected to the tailnet as celestack-storefront (100.101.102.103); localhost:5432 → my-database:5432
```

If something is wrong, you'll see why, such as a rejected key or a tag the OAuth client isn't allowed to use. Your app still starts and serves everything that doesn't need the tailnet, and the helper keeps retrying.

## Good to know

- **Ports**: local ports 8080, 1055 and 9901 are taken by your app and the helper; up to 20 forwards.
- **After idle time** the first request may take about a second longer while the connection wakes up, because Cloud Run pauses the CPU between requests.
- **Latency**: traffic often goes through Tailscale's relay servers, since Cloud Run blocks direct connections. Expect tens of milliseconds per round trip; keep chatty database work efficient.
- **Disconnect** from the Tailscale section and redeploy to leave the tailnet. You can also revoke the key in Tailscale at any time.
