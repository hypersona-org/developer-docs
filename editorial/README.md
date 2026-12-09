# Editorial guide

Status: internal contributor material. Do not move this folder into a published or search-indexed content tree.

This guide sets the structure, voice, procedure rules, evidence rules, and review checklist for Hypersona's documentation. Two frameworks do the work: Diátaxis decides what kind of page you are writing, and the Pyramid Principle decides the order inside it. The guide applies to the public site and to the [engineering documentation](../../engineering/README.md). Rules that apply to the public site only say so.

The public site is built with Astro Starlight. The project is the `docs/` directory. `npm run build` there checks the pages. The Release workflow (`.github/workflows/release.yml`, job `docs`) publishes each release's build to `https://developer.staging.hypersona.org`, and the promote to production copies the same image to `https://developer.hypersona.org`. The site describes the release it ships with, and every page names that release. The pages are written with production's addresses, and each environment's container serves them with its own (`container/default.conf.template`): staging's copy names `app.staging`, `developer.staging` and `www.staging` in the pages, the sitemap and the canonical links. Link between pages with relative paths, never with the site's base. Contributor files under `docs/internal/` are outside `docs/src/content/docs/` and are not part of that build.

Related files in this folder:

- [Documentation plan](plan.md): page map, user needs, out-of-scope list.
- [Templates](templates/): tutorial, how-to guide, reference context, explanation.

## What the docs describe

Docs describe the verified head of `main`, or a stated release version. Each page records the commit or version it was checked against in its `verified` frontmatter. If a page says nothing about a commit, it is not verified.

Unmerged pull requests are not documented as available. Name them only on the Roadmap page.

## Who reads the docs

The public site has two readers:

- People who want to understand who controls their data, how personas work, and what an app or agent can see. They meet no RDF, OIDC, or Solid terms before they understand the idea.
- Developers who integrate apps or agents. They need exact versions, commands, types, errors, and limits.

The start page offers both paths. Each path stands on its own.

The engineering documentation has two more:

- Developers who change the server. They know Java and HTTP. They do not yet know the model, the package layout, or the rules the code enforces.
- Coding agents. An agent reads [`AGENTS.md`](../../../AGENTS.md) first and follows links from there. It takes every sentence literally, so a stale sentence becomes a wrong change. Keep commands exact, name files by path, and state rules as rules.

## The public site is written for the hosted service

Hypersona is a hosted service. A reader of the public site uses it and never runs it.

- Do not tell a public reader to install, build, or start the server. Do not mention JDKs, containers, dev mode, or `localhost` as the service address. The server's repository is private, so a public page never names it, links into it, or asks the reader to check it out (the local sandbox pages were removed for this on 8 Dec 2026).
- Keep the project's inside out of public pages: no Linear ticket ids, pull request numbers, CI addresses, internal hostnames or names of private repositories. `test/public-pages.test.ts` fails the docs build when one appears. Frontmatter evidence lines are not rendered and may name them.
- The developer preview runs at `https://app.hypersona.org`, and pages print that address where a reader types it: the quickstart, a connector address, a sign-in link. Reference pages keep `{base}` and define it once: "`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the developer preview". Write production's address even when you mean staging: the staging docs show `https://app.staging.hypersona.org` in its place by themselves, so never write a staging address in a page (frontmatter evidence lines, which record where something ran, are the exception). The website is `https://hypersona.org` and the legal texts are under `https://hypersona.org/legal/`. Do not print any other hostname that is not live.
- ShapeHub has its own address, `https://shapehub.org` (THU-860). Pages print it in full for a shape, a package, a context or a publish call, such as `https://shapehub.org/hypersona/todo@1.5.0#Todo`: it is not under `{base}`. Name the address a shape had before (`https://hypersona.org/shapehub/...`, `{base}/shapes/...`) only where a page explains that both name the same shape.
- State what the preview does not offer once, on the Developer preview page. Planned features appear on the Roadmap page only. Other pages describe what works and link there.
- Running the server, configuration, and internal mechanics belong in the README and the engineering documentation.

## One mode per page

Use Diataxis (<https://diataxis.fr/>) as the internal model. Each page has one mode, and links to the others instead of mixing them.

| Mode | Reader | Title form |
| --- | --- | --- |
| Tutorial | Learns by doing one complete, safe task with made-up data | A task the reader names, for example "Store your first record" |
| How-to guide | Knows what they want to do | "How to ..." |
| Reference | Looks up a fact | A noun phrase naming the thing |
| Explanation | Wants the why, the trade-offs, the limits | A noun phrase naming the idea |

Navigation labels name reader tasks. They do not say "Tutorial" or "Explanation".

When a sentence belongs to another mode, move it to a page of that mode and link to it. A status list, a design reason, and a command do not share a page.

A public page records its mode in `mode` frontmatter. An engineering page states it in its first line, for example `Mode: how-to.`

## The point comes first

Use the Pyramid Principle (Barbara Minto) to order what a page says. The reader gets the answer, then the reasons, then the detail.

- **Open with the governing thought.** The first one to three sentences say what the page is for and its main point. A reader who stops there still leaves with the answer. If you cannot write that sentence, the page is not ready.
- **Group what supports it.** Under the opening, use two to five sections of the same kind: reasons, parts, steps, or cases. Sections do not overlap, and together they cover the question.
- **Order each group on purpose.** Steps go in time order. Parts go in the order of the thing described. Reasons go most important first.
- **Make explanation headings carry the point.** On an explanation page, a heading is a short statement, for example "A write is checked inside its transaction", not "Writes". A reader who reads only the headings gets the argument. Reference headings stay noun phrases that name the thing. How-to headings stay verb phrases.
- **One idea per paragraph.** Its first sentence states the idea. The rest supports it.
- **Cut what answers no question.** A sentence that does not support the heading over it moves to another page or goes.

How this fits each mode:

| Mode | The governing thought is | The sections are |
| --- | --- | --- |
| Tutorial | What the reader will have built | Steps, in time order |
| How-to guide | The goal | Steps, in time order, with branches where they apply |
| Reference | What the page covers | The parts of the thing, in its own order |
| Explanation | The main claim | The reasons or aspects that support it |

## Each page goes one level deeper

The site is read in layers, and each layer adds one level of detail to the one before: what Hypersona is, a quickstart, the model, the To-do app tutorial and its code, guides by interface (TypeScript SDK, MCP, LWS, ShapeHub), how the server does it, and reference last. A reader can stop at any layer and still be right. Seven rules keep it that way. They come from what Stripe, Supabase, Tailscale, Cloudflare and MDN do well, and from what made our own pages read as if a machine wrote them.

1. **Only the common case on the main path.** A step, a code sample or a paragraph shows what most readers do. Options, edge cases and limits go to the guide or reference page one level down, with a link. A page that lists every flag before the reader has run the command is a reference page in the wrong place.
2. **Connect the facts.** Do not stack sentences that each state one fact. Say how they follow from each other: "The token points at the grant, so turning the app off works on its next request." A list of five true sentences with no "so" or "because" between them reads as a report, not an explanation.
3. **Show it working first.** A tutorial or guide shows the result before the theory: the command and its real output, the screen and its real text, then why. Output in a page is copied from a run, never written from memory.
4. **A concept page defines one noun by contrast.** "A persona is the identity an app acts as, not the account the person signs in with." One page, one noun, what it is not, and the one consequence a developer relies on. The mechanism goes one level down.
5. **One level deeper per page.** A page assumes only the layers before it. It introduces at most one new idea from the layer after it, and links there for the rest. Server internals (transactions, indexes, the request path) live in "Inside Hypersona" and in reference, never on the way in.
6. **Recommend.** When there are several ways, say which one to use and when to use another. For publishing a shape package: the command line or the GitHub Action, and the HTTP API only when neither fits. A table of equal options leaves the choice to the reader who knows least.
7. **Vary the furniture.** No fixed closing headings such as "Next steps", "What you learned" or "Related" on every page, no "In this guide", and no summary that repeats the page. End on the last useful sentence, with a link where the reader goes next.

## Voice

Write like a sharp founder who is also a precise engineer: confident about what works, exact about how, silent about what does not exist yet.

- Lead with the benefit. A page, a section, or a headline opens with what the reader gets: "Ship an app without a database", "Your agent and your app see the same to-do". The mechanism follows.
- Be confident. State what the service does in plain present tense. Do not hedge every paragraph with "currently", "for now", or "not yet". Limits are stated once, on the Developer preview page, and linked.
- Every claim is one the code backs. Confidence is about tone, never about facts. No feature, number, customer, or comparison the code or a measurement does not support.
- No promises inside a page. A planned feature appears on the Roadmap page, as a headline, and nowhere else.
- Address the reader as "you". Use the present tense and the active voice. Say who does what.
- Short sentences. Vary the length: a short one for the point, a longer one when it carries a condition or a consequence.
- Use concrete, familiar words. Keep a precise technical term where it carries meaning. Define it the first time it appears, and use the same term for the same thing on every page. Record each term in the glossary below.
- Name the real thing: the command, field, file, error message, or outcome. If a sentence could appear unchanged in another product's docs, rewrite it or cut it.
- No empty superlatives ("revolutionary", "seamless", "best-in-class"), no filler openings, no "simply" or "easy", no "please" in steps.
- No em dashes. Use a period or a comma.
- No stock scaffolding such as "In this guide we will explore", and no closing summary that repeats the page.
- Do not invent experience. Do not write "we've found" or "users love" without evidence.
- Headings use sentence case. A task heading is a verb phrase. A concept heading is a noun phrase.

Example. Before: "Hypersona does not yet support registered clients on the hosted service, so you cannot currently get a grant." After: "Register your app and connect it with your own account right away. Other people connect once Hypersona has reviewed it." Both say the same true thing; the second says what the reader can do.

Do not enforce style with banned-word lists or AI-detector scores. Whether the reader finishes the task decides quality.

## Procedure rules

Every tutorial and how-to guide has these parts, in this order. Skip a part only when it does not apply, for example clean-up for a read-only task.

1. What you will have at the end.
2. Prerequisites and supported versions, stated before the first step.
3. Examples use made-up data. No real personal data, no real credentials, no tokens in examples. Do not tell the reader the service allows only synthetic data: it does not. Use placeholders such as `<persona id>` and say what each one means.
4. Numbered steps, one action each. Put the goal before the action ("To save the record, run ...").
5. For each command: the command, what each placeholder means, the expected output, and what the result means.
6. Failure and recovery next to the step where things go wrong. Include a deliberate failure case where it helps, for example a request that is denied.
7. Clean-up when the task creates resources or changes state.

Run every command and snippet yourself at the commit you document. Record the version and commit in the PR and in the page frontmatter. Do not document a method, option, route, or error that is not in the code at that commit.

## Evidence rules

- Claims about authentication, grants, revocation, isolation, or persistence need scoped runtime evidence. Say which kind: a unit or integration test run locally, a simulated provider or fixture, or a real integration. Hosted or live readiness needs evidence in the target environment.
- Screenshots and designs do not prove enforcement.
- Code comments and internal plans are not authority. Check the code and the tests.
- If a flow does not exist, say so on the Developer preview page, or list it on the Roadmap page, and stop there.
- Make no blanket accessibility or compliance claims.
- A page states what the author ran and what the author only read. "Read in code" and "ran" are different evidence.
- Put that statement in the page's `verified.evidence` frontmatter, or in the pull request for an engineering page. The body describes the product. It does not narrate the author's machine, such as which JDK was installed.
- A tutorial or how-to guide whose steps nobody has run is not published as one. Keep it as a draft, or publish the explanation and say the walkthrough is not available.

## Reference pages

The TypeScript API reference is generated from the public entry points with TypeDoc 0.28.20 and `starlight-typedoc` 0.23.2, pinned in `docs/package.json`. Private and protected members are excluded. The human context, limits, and errors are `docs/src/content/docs/reference/typescript-sdk.md`. The generated pages are `docs/src/content/docs/reference/api/`. The docs job fails if a rebuild changes them.

## Accessibility in writing

- One h1 per page and no skipped heading levels.
- Link text says where the link goes. Never "click here".
- Every informative image has alt text that gives its information. Never put a step only in a screenshot.
- Never carry meaning with color alone. Do not use "above", "below", or "on the right" to point at things.
- Commands, code, paths, and identifiers go in code formatting. Expand acronyms on first use.
- Keyboard, focus, and contrast checks of the theme are a separate review step. Record them as checks that were or were not done. Do not claim compliance.

## Review checklist

1. Which reader is this for, and can they finish the task?
2. Is the page one Diataxis mode, with links out to the others?
3. Does the opening state the point, and do the headings alone carry it?
4. Did someone run every command at the stated version, and does the shown output match?
5. Are terms defined on first use and used the same way everywhere?
6. Is every capability claim backed by code or runtime evidence?
7. Heading order, link text, alt text, text equivalents, and no meaning from color alone?
8. Read it aloud. Does it open with what the reader gets, sound confident, and claim nothing the code does not do?
9. Does it stay on its layer: the common case on the main path, facts connected, at most one idea from the layer below, and a recommendation where there is a choice?

After the checklist, someone who has not seen the page follows it from scratch. Record where they got stuck in the PR. A prose linter, if one is added later, is advisory only.

## Contribution rule

A PR that changes documented user-visible behavior updates the matching page in the same PR, or explains in the description why not. This is a review expectation. It is not a new branch-protection rule or CI gate.

## Where files go

- Contributor material (this folder): `docs/internal/editorial/`. Never inside the public content tree.
- Engineering pages: `docs/engineering/<mode>/`, listed in `docs/engineering/README.md`. GitHub renders them. The site does not build them.
- Public pages the site builds: `docs/src/content/docs/<mode>/`. A page with `draft: true` is left out of `npm run build` and out of the production sidebar. The dev server still shows it.
- A draft that is not in the site yet: `docs/public-draft/content/<mode>/`, in the same folder layout. Each draft sets `draft: true` and `published: false` in frontmatter. Move it into `docs/src/content/docs/` when the site should load it.
- Internal plans, roadmaps, agent notes, and design logs stay out of public content.

## Glossary

Add a term here when a page first defines it. One term per thing.

| Term | Meaning in these docs |
| --- | --- |
| persona | An identity a client acts as. It has an id, a name, and a description, and it owns one storage root. |
| storage root | The top container of a persona's storage. Its address is `{base}/p/{personaId}/r/{rootId}`. The persona's LWS tree, including `/storage`, `/r/...`, and `/types`, is under `/p/{personaId}`. |
| API key | A bearer token that starts with `hs_` and selects one persona. |
| client | An app or an agent that reads or writes a persona's documents. |
| shape | A description of a kind of document. A document that declares a shape is checked against it on write. |
| LWS | Linked Web Storage, the HTTP protocol an application uses to read and write documents. |
| MCP | Model Context Protocol, the protocol an agent uses to reach the same documents with tools. |
| grant | The record of what one client may do in one persona's store. The consent token carries the grant id. The record holds the actions. |
| account | The signed-in identity. An administrator approves it before it reaches any store. Approval creates its first persona. |
| admission | The status of an account: pending, approved, or suspended. Only an approved account has a session that reaches LWS, MCP, or admin. |
| consent token | An access token this server signs with ES256. It carries the persona, the client, the audience, and a grant id. It is not an API key. |
| ShapeHub | The part of the server that registers shape packages and serves them at `/shapes`. |
| type index | The server-kept list of the types and shapes of a persona's resources. Type Search reads it. |
| discover | A grant flag. When it is on, the type index can list types the client has no data grant for. It does not return document bodies. |
| protected resource metadata | The JSON document at `/.well-known/oauth-protected-resource`. It names the authorization server. Reading it is not access to documents. |
