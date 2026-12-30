---
title: "Security and privacy"
description: "How Hypersona keeps a person's data theirs: hosted in the EU, one store per persona, access by shape on every call, short-lived tokens, a log the owner can read, and an export and delete that always work."
mode: explanation
verified:
  commit: d670c17bfd122b4ae6a17dc95f9f7df8c8ba6de7
  evidence: "Read in code and in the engineering server reference at this commit: the security headers (SecurityHeaders, SecurityHeadersTest ran in CI), the sandbox policy under /p/ (StoredContentHeadersTest ran), persona isolation (401 for another persona's token, 404 for another account's session), access by shape only (PR 575), the 300-second access and ID tokens, refresh rotation with replay revocation and token revocation at /oauth/revoke, the 90-day access log, the 30-day earlier versions (kept, not yet served: THU-489), the export at /api/admin/export, session revoke and account delete in AccountApi. Hosting, log retention and contact addresses were read in the privacy, terms and acceptable use drafts in legal/. The security headers ship with release 5.1.0 and were not yet seen on staging on 24 Nov 2026. 27 Dec 2026: sharing between people is on in production since 26 Dec (thundr-be/infra 98); that https://app.hypersona.org/.well-known/webfinger answers 400 without a resource, and not 404, ran on 27 Dec. Read in code at app 8.5.0: a visitor reads only what a live, accepted share covers, never a sensitive kind (R21, R28, SharedVisitTest); versions listed and restored by the owner for 30 days (VersionsTest)."
---

Hypersona holds a person's data so that the person decides who uses it. Every part of the service is built around that: data stays in the EU, each persona is its own store, and every call from an app or agent is checked against what the person approved.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the developer preview.

## Data stays in the EU

The service, its database, its files and its logs run at Scaleway in Paris. An account and its content are not sent outside the European Economic Area by Hypersona. Data leaves only through a choice the person makes, such as signing in with Google or connecting an app or agent whose maker is outside the EEA. The [privacy policy](https://hypersona.org/legal/privacy) lists every provider.

## Signing in

A person signs in with Google or with a six-digit code sent to their email address. A handful of test accounts that Hypersona sets up itself, for example for app directory reviewers, may sign in with a password instead. They hold sample data only and can never manage the service. Their passwords are stored only as Argon2id hashes, and wrong passwords lock the account just as wrong codes do.

## One store per persona

Each persona owns one storage, and no other persona can reach it, except for what the person chose to share from it. A client's token for one persona is refused with HTTP 401 on every other persona's address, and the person's own session gets HTTP 404 on a persona that is not theirs. Only a persona's storage description answers without a credential, as LWS requires, and it lists addresses, not data.

## Access is given by shape, and checked on every call

An app or agent gets nothing until the person approves it on the consent screen, for named kinds of data in a persona. That choice is a grant. An agent that works in several personas has a grant in each. The token the client receives points at its grant, and the server reads the grant on every call:

- A client reads only documents of the shapes its grant names. Anything else is HTTP 404.
- A client writes only the shapes and actions the grant gives. Anything else is refused: HTTP 403 with a [denial code](../reference/errors/#denial-codes), or 404 when the client cannot see the item.
- A grant always names shapes. It can never name a bare `rdf:type`, so a type hidden inside a document opens nothing.
- The person can turn a client off at any time, and its next call fails.

[Grants and consent](../understand/grants/) says how this works.

## Tokens are short-lived

- An access token lives five minutes.
- A refresh token is replaced on each use. If an old one is sent again after 30 seconds, every token of that sign-in is revoked, and the person signs in to the app again.
- An authorization code works once. A second use revokes what the first gave.
- Every client must use PKCE.
- A client can revoke its own tokens at `{base}/oauth/revoke` (RFC 7009).

The person can see their signed-in sessions in the web app and end any of them. [OAuth endpoints and tokens](../reference/oauth/) has the details.

## Stored content cannot run in a browser

Everything under `/p/` is served with `Content-Security-Policy: default-src 'none'; sandbox` and `X-Content-Type-Options: nosniff`. An HTML page or SVG image someone stored runs no script when a browser opens its address, so stored content cannot attack the person who opens it.

## Every answer carries security headers

All traffic uses HTTPS. Each answer from the service sends:

- `Strict-Transport-Security: max-age=31536000`, so browsers use HTTPS only.
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` and `Referrer-Policy: same-origin`.
- A `Permissions-Policy` that switches off the camera, microphone, location, motion sensors, MIDI, payment and USB.
- A strict content security policy on answers that have none of their own: `default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`.

MCP refuses a request from a web page `Origin` that is not the service's own, with HTTP 403.

## The person can see what happened

The access log records which app or agent made, changed or deleted which item, and when. Reads are not recorded. It holds the item's address and kind, not its content. Only the owner of the persona can read it, on the Activity page, and it keeps 90 days.

The service's own technical logs hold request times, routes, status codes and error details. By design they hold no tokens, sign-in codes, email addresses, names or content, and they are kept 7 days.

## Export and delete always work

- **Export.** The web app downloads everything in an account as one zip, at any time.
- **Earlier versions.** A replaced or deleted item's earlier content is kept for 30 days, then deleted. The person can see it in the web app and put it back.
- **Delete.** Deleting a persona or the account deletes its content at once. Deleted content leaves the database backups within 7 days.
- **A full store can still be emptied.** A delete is never refused for being over the quota.

## Report a problem

| What | Where |
| --- | --- |
| A security weakness, or a leaked client secret, publish key or token | `security@hypersona.org` |
| Content that is illegal or harms you, and abuse of the service | `report@hypersona.org` |
| A question about your personal data | `privacy@hypersona.org` |
| Anything else | `support@hypersona.org` |

Testing in good faith is welcome: only against your own accounts and data, without harming the service or anyone else's data, and with time for a fix before you publish. The [acceptable use policy](https://hypersona.org/legal/acceptable-use) says so in full.

No service is perfectly secure. During the [beta](../about-the-beta/), keep your own copy of anything that matters.
