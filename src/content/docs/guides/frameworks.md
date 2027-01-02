---
title: Frameworks and settings
description: What Celestack detects, and how static sites and server apps are built and run.
---

When you import a repository, Celestack reads its `package.json` and lock file to choose sensible settings. You can override every one of them, then or later in the project's **Settings → Build**: the production branch, framework, whether it runs as a server or static files, root directory, and install, build, output and [release](/guides/release-commands/) settings. Changes apply from the next deployment.

## Detection

| Your project uses | Runs as | Output |
| --- | --- | --- |
| `next` | Server | `next start` |
| `nuxt` | Server | `node .output/server/index.mjs` |
| `@sveltejs/kit` | Server, or static with `@sveltejs/adapter-static` | `node build`, or the `build` folder |
| `astro` | Static, or server with `@astrojs/node` | the `dist` folder, or `node dist/server/entry.mjs` |
| `@angular/core` | Static | the `dist` folder |
| `vite` | Static | the `dist` folder |
| `express`, `fastify`, `hono`, `koa`, `@nestjs/core`, or a `start` script | Server | `npm run start`, or `node <main>` |
| A `Dockerfile` (in the root directory) | Server | whatever the image runs |
| No `package.json` | Static | the repository itself (or `public/`) |

If your `package.json` has a `start` script, server apps always start with it.

**Package manager**: taken from the `packageManager` field, or else from the lock file (`pnpm-lock.yaml`, `yarn.lock`, `bun.lock`); npm otherwise. The install command is `<manager> install` and the build command `<manager> run build` when a `build` script exists.

**Node.js**: version 22.

## Change the framework

Pick another **Framework** or **Runs as** under **Settings → Build**. While a build is running you can't: wait for it to finish, or cancel it. What is live keeps running until the next deployment goes live.

- **From server to static files:** the server stops once a static version is live, and costs nothing from then on.
- **From static files to server:** the app gets the standard size. Change it, and its monthly limit, under **Settings → Size and copies** and **Spending**.

A Dockerfile and a Node.js server always run as a server.

## Monorepos

Set **Root directory** to the folder that holds the project's `package.json`, such as `apps/web`. Commands run there, and the output directory is relative to it.

## Dockerfile

Any language works if the root directory has a `Dockerfile`: Rust, Go, Python, Java, anything. A Dockerfile wins over `package.json` detection.

- It is built for `linux/amd64` with BuildKit. Multi-stage builds work, and keep images small.
- Your environment variables are available [while building](#variables-in-a-dockerfile), if the Dockerfile asks for them.
- The image's own `CMD` or `ENTRYPOINT` starts the app, and it must listen on `0.0.0.0`, on its [port](#port).
- The **root directory** is the build context, and the file must be named exactly `Dockerfile`. Add a `.dockerignore` (for `node_modules`, `.git`, `target` and the like) to keep the upload fast.
- `docker build` can take up to 15 minutes, and the whole deployment 30. Cache dependencies in an early layer, copying only the lock file before `COPY . .`, so later builds are faster.
- Base images must be public. Private registries aren't supported yet.
- What goes in the Dockerfile is up to you: Celestack builds and runs it as written, with the [limits](/reference/limits/) of a server app.
- Dockerfile apps run on Pulsar by default, or on [Sirius](/guides/always-on/) if you have access.

```dockerfile
FROM rust:1 AS build
WORKDIR /src
COPY . .
RUN cargo build --release

FROM debian:trixie-slim
COPY --from=build /src/target/release/my-app /usr/local/bin/my-app
EXPOSE 8080
CMD ["my-app"]
```

### Variables in a Dockerfile

The running app gets all its variables by itself. To use one **while building**, ask for it by name:

```dockerfile
# A secret: only this step sees it, as a file.
RUN --mount=type=secret,id=NPM_TOKEN \
    NPM_TOKEN="$(cat /run/secrets/NPM_TOKEN)" npm ci

# A value that is public anyway.
ARG NEXT_PUBLIC_API_URL
RUN npm run build
```

- Use the first form for anything secret. `ARG` works for secrets too, and Celestack removes their values from the image's history, but a step can still write them into a file.
- Don't copy a secret into `ENV` or a file in the image: it stays there. The build log warns you about `ENV`.
- When only the value of a mounted secret changes, Docker may reuse a step's earlier result. Changing an `ARG` runs the steps after it again.

## Port

Requests reach a server app on one port, and the app gets that number in the `PORT` environment variable. Celestack picks it in this order:

1. **Port** under the project's **Settings → Size and copies**, or `celestack scale --port 3000`, if you set one.
2. The port your Dockerfile exposes: `EXPOSE 3000` means 3000. With several, 8080 if it is one of them, else 80, else 8080.
3. 8080.

So an image that always listens on its own port, such as `nginx` on 80, works as it is. The build log names the port when it isn't 8080. A new port reaches the live version without a rebuild, and if nothing answers there the old copies keep serving.

Projects that were already running in December 2026 are set to 8080. Clear the field to use the port the Dockerfile exposes.

Ports 1055 and 9901 are Celestack's own, and a [tailnet port forward](/guides/tailscale/) can't have the same port as the app.

## Static sites

On **[Polaris](/guides/how-projects-run/)**, the output directory is uploaded and served from the edge.

- `/about` serves `about.html`; if `about` is a folder, it redirects to `/about/`, which serves `about/index.html`.
- A `404.html` at the top of the output is used for pages that don't exist.
- Single-page apps (Vite, Angular, plain static) without a `404.html` get `index.html` for unknown paths, so client-side routing works. Missing files such as scripts and images still return 404.

## Server apps

Celestack builds your app into a container. By default it runs on **[Pulsar](/guides/how-projects-run/)** (serverless):

- **Listen on `PORT`.** Your app gets `PORT` (8080 unless you change its [port](#port)) and `HOST=0.0.0.0`. Most frameworks follow these by themselves; plain Node servers should use `process.env.PORT`.
- **It scales to zero.** When no requests arrive for a while, the app stops; the next request starts it again, which takes a moment (a cold start). Up to 2 copies run at busy times.
- **Each copy has 1 CPU and 512 MB of memory**, and handles up to 80 requests at once. A request can take up to 5 minutes.
- **The CPU is only available while handling requests.** Work in the background between requests (timers, queues) is paused until the next request.
- **The disk is temporary.** Files you write disappear when the copy stops. Keep data in a database.
- **Paths ending in `z` are reserved**, such as `/healthz`: they never reach a Pulsar app. Use `/health` or similar instead. Sirius apps don't have this limit.
- `NODE_ENV` is `production`.

Apps that must keep running between requests, such as bots, game servers or apps that hold sessions open, can run on [Sirius](/guides/always-on/) instead.

Polaris projects have no runtime of their own, so they don't get runtime logs or Tailscale.
