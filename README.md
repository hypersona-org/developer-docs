# Hypersona developer docs

The site at [developer.hypersona.org](https://developer.hypersona.org/): guides for people who build apps on Hypersona or connect agents to it. It is an Astro Starlight project, served from GitHub Pages.

| You are | Read | Where it lives |
| --- | --- | --- |
| Building an app, connecting an agent, or evaluating Hypersona | The [site](https://developer.hypersona.org/) | [`src/content/docs/`](src/content/docs/) |
| Writing or reviewing documentation | The [editorial guide](editorial/README.md) and the [documentation plan](editorial/plan.md) | [`editorial/`](editorial/) |

Pages follow [Diátaxis](https://diataxis.fr/): a page is a tutorial, a how-to guide, a reference, or an explanation, and never two of them.

## Build the site

```shell
npm ci
npm test
npm run build
```

- `npm run dev` shows pages marked `draft: true`. `npm run build` leaves them out.
- `npm run build` regenerates `src/content/docs/reference/api` with TypeDoc from the `.d.ts` files of the installed `@hypersona-org/sdk`, and copies that package's `skills/` to `/skills/`, `/skill/` and `/.well-known/agent-skills/` (`skill.mjs`). `package.json` pins the SDK version, so the site documents one SDK release. A new SDK release comes in as a Dependabot pull request.
- `test/quickstart-output.test.ts` runs `hypersona shapes pull` of the pinned SDK with the manifest the to-do walkthrough shows, and fails when the Quickstart prints something else. When it fails after an SDK update, copy the new output to the page.
- `npm run build` also writes the site for coding agents and models (`agents.mjs`): `/llms.txt` lists every published page by section with its description, every page is served as Markdown too (`/apps/connect/` at `/apps/connect.md`, the home page at `/index.md`), and `/robots.txt` lets every crawler read the site. The Markdown form takes only the title and the description from a page's frontmatter, never its evidence, and writes links between pages out in full to the Markdown form. `test/agents.test.ts` runs the leak check on every generated file.
- The header is the one of hypersona.org and ShapeHub, with the search of these pages. Its links are in `src/site-links.mjs`; on a screen under 72rem wide they are at the top of the menu instead. The light and dark switch is in the footer, and on a phone at the end of the menu. The footer also links to https://status.hypersona.org.
- The pages print production's addresses (`https://app.hypersona.org`). There is no staging copy. `DOCS_SITE` and `DOCS_BASE` build the pages for another address; links between pages are relative, so write them that way (`../../reference/oauth/`).
- GitHub Pages sends no security headers, so every page carries the Content Security Policy in a meta tag (`astro.config.mjs`), and `public/.nojekyll` keeps Pages from dropping `/.well-known/`.
- The LWS conformance report page shows the report a build finds in `conformance/` (`conformance.mjs`). CI downloads it from `https://hypersona.org/conformance/lws/`, where the website serves the report of the release live in production; a build without one says no report is included. The production report changes when a new service release reaches production, so `.github/workflows/conformance.yml` checks twice a day (and on Run workflow) and publishes the latest release of this site again when the report production serves differs from the site's.

## CI and releases

[`pages.yml`](.github/workflows/pages.yml) runs `npm test` and `npm run build` on every pull request and push to main, and fails when the build changes the committed API pages. release-please keeps a release pull request open on main ([`release.yml`](.github/workflows/release.yml)); merging it tags `vX.Y.Z` and publishes that tag's build to Pages, then checks the live site. The footer names the docs release and the SDK version it documents. Workflows run on GitHub-hosted runners.
