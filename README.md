# Documentation

This directory holds two sets of documentation and the site project that publishes one of them. Pick the set by who you are.

| You are | Read | Where it lives |
| --- | --- | --- |
| Building an app, connecting an agent, or evaluating Hypersona | The [public site](https://developer.hypersona.org/) | [`src/content/docs/`](src/content/docs/) |
| Changing the server, as a person or a coding agent | The [engineering documentation](engineering/README.md) | [`engineering/`](engineering/) |
| Writing or reviewing documentation | The [editorial guide](internal/editorial/README.md) and the [documentation plan](internal/editorial/plan.md) | [`internal/editorial/`](internal/editorial/) |

Both sets follow [Diátaxis](https://diataxis.fr/): a page is a tutorial, a how-to guide, a reference, or an explanation, and never two of them.

[`plans/`](plans/) holds dated design plans. They record intent at the time they were written. They are not a description of `main`. [`review/`](review/) holds screenshots from a past review of the admin page.

## Build the public site

The site is an Astro Starlight project rooted in this directory. It is served at `https://developer.hypersona.org` on Scaleway, and staging's copy at `https://developer.staging.hypersona.org`, from the image in [`Dockerfile`](Dockerfile). The pages print production's addresses; the image starts with `HYPERSONA_APP_URL`, `HYPERSONA_DOCS_URL` and `HYPERSONA_SITE_URL`, and nginx serves the pages with those in their place, so staging's copy names staging (`container/default.conf.template`). `DOCS_SITE` and `DOCS_BASE` build it for another address; links between pages are relative, so write them that way (`../../reference/oauth/`).

```shell
npm ci --ignore-scripts --prefix ../packages/sdk
npm ci
npm test
npm run build
```

TypeDoc resolves the SDK from `packages/sdk/node_modules`, so that install comes first.

- `npm run dev` shows pages marked `draft: true`.
- `npm run build` omits those pages and regenerates `src/content/docs/reference/api` from `packages/sdk` with TypeDoc.

## What CI does with it

The `docs` job in [`.github/workflows/build.yml`](../.github/workflows/build.yml) runs `npm test` and `npm run build`, then fails if that regeneration changes the committed API pages. The `docs` job of [`.github/workflows/release.yml`](../.github/workflows/release.yml) builds the image from each release tag and rolls it out with that release ([Deploy to staging](engineering/how-to/deploy-to-staging.md#the-developer-docs)). The old GitHub Pages address keeps a page at every old address that sends the reader to the same page on the developer site, from the last run of the retired `pages.yml` (22 Nov 2026). The build job runs `npm run coverage`, and Sonar reads `docs/coverage/lcov.info` with the other JavaScript coverage reports.
