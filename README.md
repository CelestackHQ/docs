# Celestack Docs

The guides at [docs.celestack.app](https://docs.celestack.app), built with [Astro Starlight](https://starlight.astro.build) and hosted on Celestack itself.

Pages live in `src/content/docs/` as Markdown; the sidebar is in `astro.config.mjs`.

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # into dist/ (if code blocks lose their style, delete node_modules/.astro)
```

Pushing to `main` deploys. Other branches get a preview address.
