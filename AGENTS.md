# AGENTS.md

Guidance for coding agents (Claude Code reads it through `CLAUDE.md`) and for people new to this repository.

## What this is

developer.hypersona.org, the public guides and reference for people who build apps on Hypersona or connect agents to it. Hypersona is a personal data store: "Hypersona exists so a person, not an app or an agent, owns their typed data." Astro Starlight, published to GitHub Pages on each release. Start with [README.md](README.md); the writing rules are [editorial/README.md](editorial/README.md).

| Repository | What it is |
| --- | --- |
| [hypersona-app](https://github.com/thundr-be/hypersona-app) (private) | The server, the admin app and the website. Holds the engineering docs, owner decisions and roadmap under `docs/engineering/`. These pages moved here from its `docs/` folder in December 2026; their history stays there. |
| [sdk](https://github.com/hypersona-org/sdk) | `@hypersona-org/sdk`. This site pins a version of it and builds the API reference, the skills endpoint and the Connect glyph check from the installed package. |
| [plugins](https://github.com/hypersona-org/plugins) | The coding-agent plugin; it copies the skills this site serves. |

## Commands

```bash
npm ci
npm test         # site config, skills endpoint, leak check of every public page and skill
npm run build    # the site in dist/, and regenerates src/content/docs/reference/api (commit the result)
npm run dev      # drafts included
```

## Rules

The full rules are the [working agreement](https://github.com/thundr-be/hypersona-app/blob/main/docs/engineering/reference/working-agreement.md) (private). Here:

- Follow the [editorial guide](editorial/README.md): one Diátaxis mode per page, the point first, no claim the code does not support. Say "ran" or "read in code" in the evidence frontmatter for every behaviour a page describes.
- A page describes what is live on `https://app.hypersona.org` and in the SDK version `package.json` pins, never behaviour that is only merged. A docs change that goes with a server or SDK change is its own pull request here, linked from the code pull request, and merges once that behaviour is released.
- Print `https://app.hypersona.org` where a reader types the address, and `{base}` on reference pages. Never name or link the private server repository, a task or ticket number (`HYP-`, `THU-`), a pull request number or an internal address in rendered text: `test/public-pages.test.ts` checks it. Evidence frontmatter is not rendered and may name them.
- Generated files are regenerated, not edited: `src/content/docs/reference/api/` comes from `npm run build`. CI fails when it drifts.
- One pull request per slice, from current `main`, with acceptance criteria and what ran in the body. Merging needs green checks on the head, an independent review PASS on the exact head SHA for anything beyond a mechanical change, and a squash merge with the SHA guard. No self-approval, no auto-merge, no admin override.
- Merging the release pull request publishes the site: Laurens decides. Workflow permissions, runners, the Pages settings and DNS are his.
- Never weaken, skip or delete a test to get green. Synthetic data only; write keys as `hs_...`. Never read or print secrets.
- Work items are on Hypersona's own private board (`HYP-` numbers; work from before 31 December 2026 also carries a `THU-` number), never in GitHub issues.
