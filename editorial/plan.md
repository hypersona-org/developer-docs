# Documentation plan

Status: internal. This plan maps every documentation page to one reader need and one Diataxis mode, and lists the gaps in priority order. It was reviewed against `main` at commit `34127fa`. Where this plan disagrees with a page or with the code, the code wins, then the page.

Rules for writing pages are in the [editorial guide](README.md).

## The gaps, most important first

1. **The tutorials use a sandbox, not the hosted service.** A developer cannot get a token from the hosted service: no screen creates a grant, the client list is fixed, the SDK sends no `nonce`, and a granted client cannot create a container. When those are fixed, rewrite the tutorials against the hosted service with OAuth.
2. **Only Claude has been connected to a hosted service.** On 16 Nov 2026 Claude ran `browse`, `types`, and `shapes` against staging. ChatGPT and Claude Code on their own have not been connected: the OAuth and MCP sequences for them were driven from a script against a server with a stand-in identity provider. Connect them to a deployed service and record it.
3. **The SDK's schema pre-check and type generator were read in code, not run.** Creating, listing, and updating through the SDK were run.
4. **`demo/todo/README.md` still describes the dev persona seed and API keys.** Neither is the path a hosted user takes.
5. **There is no contributor tutorial.** The engineering how-to for running locally was run, without a container runtime. A first-day tutorial is still to write.

## How the public pages were verified

At commit `34127fa` the server was started with JDK 25, PostgreSQL 16, and a stand-in OpenID Connect provider, with a session required. Sign-in, approval, the authorization code flow with PKCE, refresh, token exchange, storage and MCP calls with grant-limited tokens, and revocation were exercised. Grants were inserted into the database by hand. Each page's `verified.evidence` says what was run for that page.

## Public site

Source: `docs/src/content/docs/`. Readers: developers who build apps and agents on the hosted service, and people who evaluate it. Structure since 2 Dec 2026 (Laurens's docs request that day): seven groups in the order a developer goes deeper, each one level of detail below the one before. The [editorial guide](README.md#each-page-goes-one-level-deeper) has the rules that keep each page on its layer.

| Group | Pages | Reader need | State |
| --- | --- | --- | --- |
| Start | Hypersona for developers, Quickstart, Try it with an agent | Decide, then get a first result | Rewritten 2 Dec. The quickstart runs the To-do app and shows its code (Laurens chose code first, 2 Dec); the agent page needs no code. |
| Understand Hypersona | How Hypersona works, Personas, Shapes and ShapeHub, Storage, Grants and consent, Apps and agents | The model, one noun per page | Rewritten 2 Dec. Grants and consent replaces Permissions (redirect kept). |
| Learn by building | Build a to-do app with no backend, How the To-do app works, Build a calendar that updates while the person is away | Learn by building a real app, first in the browser and then with a server | Tutorial ran 2 Dec against a local server, Folio Tasks included; the code walkthrough is new. |
| Guides | TypeScript SDK, Agents and MCP, LWS over HTTP, ShapeHub, Ship your app | Do one task with one interface | Grouped by interface 2 Dec. Page rewrites follow in a second pull request. |
| Inside Hypersona | One to-do, an app, and an agent; versions, discovery, security | How the server does it | Grouped 2 Dec. The worked example still uses slash IRIs and hand-written grants; "A request, step by step" and "A write, step by step" are to write. |
| Reference | TypeScript SDK and API, LWS, MCP, OAuth, client ID document, package terms, errors, limits | Look up a fact | Shape IRIs move to the @ form with PR 728. |
| Platform | Developer preview, Roadmap, sandbox, local sandbox script | Know the terms of the preview | Unchanged 2 Dec. |

## Engineering documentation

Source: `docs/engineering/`. Readers: developers and coding agents who change the server.

| Page | Mode | Reader need |
| --- | --- | --- |
| Architecture | Explanation | Know how the process is built and where each part lives |
| Hosting | Explanation | Know how the service is deployed and what the server lacks for it |
| Security model | Explanation | Know which credential opens which path, and what admission stores |
| Type index | Explanation | Know why search can lag a write |
| LWS conformance | Explanation | Know what the conformance job proves |
| Run and test the server locally | How-to | Get a server and a test run |
| Change the database schema | How-to | Change a table without breaking startup |
| Add a shape package | How-to | Ship a shape |
| Run the LWS conformance suites | How-to | Reproduce the CI job |
| Deploy with Google sign-in | How-to | Prepare a hosted test |
| What `main` does today | Reference | Know what is built and what is not |
| Server reference | Reference | Look up a path, a status code, or a limit |
| Configuration | Reference | Look up a variable or a default |

`README.md` at the repository root is the front door for both sets. `AGENTS.md` is the entry point for coding agents.

## Two references overlap

The public reference pages (`reference/lws`, `reference/mcp`, `reference/oauth`, `reference/errors`) and the engineering [server reference](../../engineering/reference/server.md) describe the same routes. The engineering page is the more detailed one. The owner has not decided whether it stays the engineering reference or becomes the source the public pages are generated or copied from. Until then, a change to a route updates both.

## Out of scope for now

- Secrets and repository settings.
- UI documentation and screenshots of the admin page, which wait on an approved design.
- Pages that copy internal plans, roadmaps, agent notes, or design logs.
- Translations.
- A prose linter. If one is added later, it is advisory.

## Open questions for the owner

- Which of the two references is the source of truth. See "Two references overlap".
- Which commit or release the public site describes once the TypeScript SDK is published.

The site theme in `docs/src/styles/hypersona.css` takes its brand colours, type, radius, and focus ring from `@thundr-be/hypersona-ui` (`packages/ui/src/styles/tokens.css` in thundr-be/hypersona-design-system). Its text greys are derived from those tokens, as the comment in the file says. The files in `docs/public/brand/` are that repository's `branding/` artwork, renamed for the background they suit, plus two Connect button glyphs combined from `HConnectButton`'s layers. When the design system changes a token or an asset, change it here too.
