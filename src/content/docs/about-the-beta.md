---
title: "About the beta"
description: "Hypersona is in beta: what that means for your data, how to get an account, what is in it, the limits that apply, and where to ask for help."
mode: reference
verified:
  commit: 7010965c10587867bd2b2e234a190a118220756f
  evidence: "Read in code at this commit: the storage quota defaults (HypersonaConfig, 1 GB and 100,000 resources), the persona limit (3), the request limits in application.properties, the export at /api/admin/export, and the Beta label in the web app. The help address follows the legal drafts at d670c17 (support@hypersona.org). Get help: read in code at 506b2e3f (HelpPage.vue, HelpView.vue, HelpMail, the error page link) and ran there in HelpTest, ErrorPageTest, help.test.ts and PublicApp.test.ts, 24 Dec 2026. 31 Dec 2026: the page Developer preview (/preview/) was merged into this one, with its evidence, which was, read at c1dc9a1a: Read in code at this commit: the storage quota defaults (HypersonaConfig, 1 GB and 100,000 resources), the persona limit (3), the request limits in application.properties, API keys refused outside the sandbox profile, client review rules (ClientRegistrationRules, DeveloperClients). Shipped capabilities ran in the server's and web app's tests at 7efc6c6 (19 Nov 2026, listed in the engineering status page) and at later commits for the changes since. The service is release 4.0.0 on https://app.staging.hypersona.org. The contact address follows the legal drafts at d670c17 (support@hypersona.org). Open sign-up (hypersona.admission.open-sign-up) was read in code at b0b871e and has been on in production since 7 Dec 2026; on 8 Dec 2026 the sign-in page of https://app.hypersona.org offered Continue with Google and a code by email (opened in a browser, no account made). Updated 28 Dec 2026: search by field and word, on in the hosted service since that day; see the evidence of the page on it. 28 Dec 2026: synced calendars (calendar 1.2.0) and wellbeing 1.0.0 are in the shape list of the hosted service (ran). That Cursor needs its own client ID in its settings is on the page Connect an agent, with its evidence there. 31 Dec 2026: that beta data may be reset, with at least 14 days' notice, is in the Terms of Service, section 4."
---

Hypersona is in beta: the full service runs at `https://app.hypersona.org`, and anyone can sign in. It works and you can keep real data in it, but it is still changing, and it can lose data. Every signed-in page shows a **Beta** label that links here. [Roadmap](../roadmap/) says what comes next.

## Your data can be lost

A release or an incident can lose or damage stored documents. We may also reset beta data. If we do, we tell you at least 14 days before, so you can export it first. Keep your own copy of anything that matters to you:

- **Export your account.** In the web app, open **Your data** and download everything as one zip. You can do that at any time, also before you agree to new terms.
- **Keep the originals.** Files you upload are safest when the original also stays on your own device.

## Get an account

Sign in at `https://app.hypersona.org/sign-in`, with Google or with a six-digit code sent to your email address. There is nothing to ask for first. The first sign-in asks you to agree to the Terms of Service, then creates your account and your first persona.

There is no charge during the beta.

## What you get

| Area | In the beta |
| --- | --- |
| Accounts and personas | Sign-in, up to three personas per account, each with its own store. A persona can be renamed, switched, and deleted, and the whole account exports as one zip. |
| Storage | LWS (Linked Web Storage) under `{base}/p/{personaId}`: containers, documents, metadata, a type index, search by kind, field and word, versions with `ETag`, and conditional writes. `{base}` is `https://app.hypersona.org`. |
| Notifications | Change notifications as a server-sent event stream or signed webhooks, limited to what the subscriber may read. |
| Shapes | ShapeHub at `https://shapehub.org`, readable without an account: to-dos, notes, files, documents, slide decks, contacts, events, synced calendars, journal entries, photos, trips, and wellbeing such as mood, sleep, and measurements. Every write that declares a shape is checked. You can publish your own packages under your developer name, from the editor in the Developer area, the command line, or an agent. |
| Apps | OAuth with pushed authorization requests, PKCE, refresh tokens, and token exchange. Register your app in the Developer area and connect it with your own account at once. People you invite can connect it before review; everyone else after Hypersona has reviewed it. |
| Agents | MCP at `{base}/mcp`. Claude, Claude Code, ChatGPT, Codex, VS Code, Zed, goose and opencode connect with no registration. Cursor does too, once you put its own client ID in its settings: see [the agents that can connect](../agents/mcp/#agents-that-can-connect). An agent that needs more access hands the person an approval link. |
| The person's controls | A consent screen, Apps & assistants to keep fewer kinds or turn a client off, an access log of changes kept 90 days, and export of everything as one zip. |
| Hypersona Build | A free limited preview at `https://build.hypersona.org` that writes a small app from a sentence and puts it online under `hypersona.eu`, with its data in your own Hypersona. See [Make an app with Hypersona Build](../start/build/). |
| SDK | `@hypersona-org/sdk` for TypeScript: the Connect with Hypersona button, typed collections, offline sync, and an agent skill for coding agents. |

## Limits

| Limit | Value |
| --- | --- |
| Personas per account | 3, the first one included. One more is `409` with code `persona_limit`. |
| Storage per persona | 1 GB of documents and metadata, and 100,000 documents. Containers and metadata do not count towards the 100,000. A write past either is `507` with code `quota_exceeded`. Ask if you need more. |
| LWS writes | 1,200 a minute per caller. |
| MCP tool calls | 600 a minute per caller. |
| OAuth | 30 pushed authorization requests, 60 authorize requests, and 60 token requests a minute per network address. |
| Request body | 16 MB. |

Over a request limit the answer is `429` with `Retry-After`. [Limits and quotas](../reference/limits/) has every number, and [Errors](../reference/errors/) every status code and problem body.

## What to know before you build

- **OAuth tokens, not API keys.** The hosted service accepts a signed-in session or an OAuth access token. It does not accept API keys.
- **Creating a container needs `create`.** A grant with no `create` on any document type, such as a read-only grant, cannot create a container. The SDK's `shape()` creates one when it finds none, so ask for `create` on the type your app writes.
- **Only the account owner sees the access log.** There is no developer view of your app's refusals yet. Your app sees the status code and the problem body of each refusal.

## Terms

You agree to the Terms of Service when you make your account. When a new version applies, you are asked once at your next sign-in. If you don't agree, you can still take your data out or delete your account. The version you agreed to is in your export.

## Help

Open [Get help](https://app.hypersona.org/help), choose what it is about and write what happened. It works without signing in too. You get a reference, and a person answers by email, usually within two working days. The **Get help** link on an error page adds that page's correlation ID for you.

You can also write to `support@hypersona.org`.
