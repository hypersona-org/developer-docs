---
title: "Developer preview"
description: "What the Hypersona developer preview gives you, its limits and quotas, and how to start."
mode: reference
verified:
  commit: c1dc9a1a1026549877f74f3f6a724954d2a4053d
  evidence: "Read in code at this commit: the storage quota defaults (HypersonaConfig, 1 GB and 100,000 resources), the persona limit (3), the request limits in application.properties, API keys refused outside the sandbox profile, client review rules (ClientRegistrationRules, DeveloperClients). Shipped capabilities ran in the server's and web app's tests at 7efc6c6 (19 Nov 2026, listed in the engineering status page) and at later commits for the changes since. The service is release 4.0.0 on https://app.staging.hypersona.org. The contact address follows the legal drafts at d670c17 (support@hypersona.org). Open sign-up (hypersona.admission.open-sign-up) was read in code at b0b871e and has been on in production since 7 Dec 2026; on 8 Dec 2026 the sign-in page of https://app.hypersona.org offered Continue with Google and a code by email (opened in a browser, no account made). Updated 28 Dec 2026: search by field and word, on in the hosted service since that day; see the evidence of the page on it. 28 Dec 2026: synced calendars (calendar 1.2.0) and wellbeing 1.0.0 are in the shape list of the hosted service (ran)."
---

The developer preview is the full Hypersona service at `https://app.hypersona.org`, and anyone can sign in. You build real apps and agents against it. This page lists what it includes, its limits, and how to start. [Roadmap](../roadmap/) says what comes next.

## Get an account

Sign in at `https://app.hypersona.org/sign-in`, with Google or with a six-digit code sent to your email address. There is nothing to ask for first. The first sign-in asks you to agree to the Terms of Service, then creates your account and your first persona.

Questions go to `support@hypersona.org`.

There is no charge during the preview.

## What you get

| Area | In the preview |
| --- | --- |
| Accounts and personas | Sign-in, up to three personas per account, each with its own store. A persona can be renamed, switched, and deleted, and the whole account exports as one zip. |
| Storage | LWS (Linked Web Storage) under `{base}/p/{personaId}`: containers, documents, metadata, a type index, search by kind, field and word, versions with `ETag`, and conditional writes. `{base}` is `https://app.hypersona.org`. |
| Notifications | Change notifications as a server-sent event stream or signed webhooks, limited to what the subscriber may read. |
| Shapes | ShapeHub at `https://shapehub.org`, readable without an account: to-dos, notes, files, documents, slide decks, contacts, events, synced calendars, journal entries, photos, trips, and wellbeing such as mood, sleep, and measurements. Every write that declares a shape is checked. You can publish your own packages under your developer name, from the editor in the Developer area, the command line, or an agent. |
| Apps | OAuth with pushed authorization requests, PKCE, refresh tokens, and token exchange. Register your app in the Developer area and connect it with your own account at once. People you invite can connect it before review; everyone else after Hypersona has reviewed it. |
| Agents | MCP at `{base}/mcp`. Claude, Claude Code, ChatGPT, Codex, VS Code, Zed, goose and opencode connect with no registration. An agent that needs more access hands the person an approval link. |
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

- **The preview can lose data.** It is a preview service: a release or an incident can lose stored documents. Keep a copy of anything you cannot recreate, and use the export.
- **OAuth tokens, not API keys.** The hosted service accepts a signed-in session or an OAuth access token. It does not accept API keys.
- **Creating a container needs `create`.** A grant with no `create` on any document type, such as a read-only grant, cannot create a container. The SDK's `shape()` creates one when it finds none, so ask for `create` on the type your app writes.
- **Only the account owner sees the access log.** There is no developer view of your app's refusals yet. Your app sees the status code and the problem body of each refusal.
