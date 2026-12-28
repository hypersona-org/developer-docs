---
title: "Errors"
description: "Every status code a client sees from storage, MCP, and the authorization server, with its cause."
mode: reference
verified:
  commit: 091894facc12a62ce32064a3870fa45212cd6d7b
  evidence: "The 429 row and the resource quota line were read in code at e17b8fa (Limits, TooManyRequests, QuotaGuard; RequestLimitTest and StorageQuotaTest ran in CI). The OAuth error causes were read in code at this commit. Ran against an instance of this commit with sign-in required (JDK 25, PostgreSQL 16, a stand-in identity provider in place of Google). The 401, 403, 404, 412, 422, and OAuth errors were produced in the run. The other rows were read in code and in the engineering server reference. The denial codes were read in code and ran in DenialCodesTest on the change that added them (THU-274). The lines on how a first grant is reached were updated for PR #104 and checked against its tests (AuthorizationServerTest), not run against an instance. The 507 storage quota refusal (THU-498) ran in StorageQuotaTest and AccountQuotaTest, not against a hosted instance. The 406 row and invalid_authorization_details were read in code at d670c17 (LwsMediaTypes.admitsListing, AuthorizationDetails, ConsentConnect). Updated 4 Dec 2026, read in code and not run: the 412 row (Preconditions: date validators on reads only, THU-846). Updated 28 Dec 2026: the errors of an exchange for another person's storage ran against an instance of v8.7.0 (89f308c2) with SDK 0.17.1. Updated 30 Dec 2026, version 8.8.0: the 401 body, unsupported_grant_type, unsupported_response_type (as a redirect and at /oauth/par), invalid_scope at /oauth/par and login_required with prompt=none ran against the hosted service. The three other prompt=none errors were read in code at v8.8.0 and ran in the server's PersonaChoiceFlowTest. On the same day a 401 without a body, for something that is no token and for /mcp, ran against the hosted service; the revoked and the expired token ran on a local server of that release in the review of this change. 31 Dec 2026: the causes of invalid_authorization_details, and and which kinds are refused only after the sign-in (RequestPersonas; for a withdrawn version also WithdrawnVersionTest), were read in code at v8.8.0; OAuthError.description ran with SDK 0.19.0."
---

Storage errors are `application/problem+json` when they carry a body. An HTTP 401 can come without one: a token that expired, was revoked or is no token gets no body, and `/mcp` never sends one. Read `WWW-Authenticate`, which always says why. A request to storage without a credential gets `{"title":"Unauthorized","status":401,"detail":"Authentication is required"}`. OAuth errors are JSON, `{"error":"..."}`, or an `error` parameter on the redirect. A refusal you can act on also names a [denial code](#denial-codes). MCP (Model Context Protocol) refusals are tool errors, not HTTP errors.

## Status codes

| Status | When |
| --- | --- |
| 206 | A single byte range. |
| 304 | `If-None-Match` or `If-Modified-Since` says nothing changed. |
| 308 | The resource id is not in its canonical spelling. |
| 400 | The body does not parse, a field is invalid, or an OAuth request is refused without a redirect, with one of the [OAuth errors](#oauth-errors). |
| 401 | No credential, a rejected token, or a token for another persona or another resource. `WWW-Authenticate` names `resource_metadata`. A rejected token adds `error="invalid_token"`. An OAuth request from an unknown or unreviewed client: `invalid_client`. On `/oauth/authorize`: `login_required`. |
| 403 | The account is pending or suspended. A grant-limited token may not create, modify, or delete: `consent_required` or `insufficient_scope`. An MCP request from an `Origin` that is not the service's own. A request to add a persona. |
| 404 | Unknown persona or resource. A signed-in person asking for another persona's path. A grant-limited token reading a document its grant does not cover. The approval address. |
| 405 | The method is not allowed. `Allow` lists the methods. |
| 406 | A container read whose `Accept` admits none of its listing types, such as `text/turtle` alone. |
| 409 | Delete of a container that has members. A patch that does not apply. A change to a server-managed link. Adding a persona to an account that has as many as it may: `persona_limit`. |
| 412 | A precondition failed: `If-Match`, `If-None-Match` or `If-Unmodified-Since` on a write, and nothing was written, or `If-Match` or `If-Unmodified-Since` on a read. A write with `If-Match` ignores `If-Unmodified-Since`. |
| 413 | The body is over the limit, or a JSON Patch has too many operations. |
| 415 | A media type that is not accepted for metadata or a patch. |
| 422 | The document does not match a declared shape, the shape is unknown, the declaration is on a container, or the content is not RDF. Or a JSON Patch makes the document too long or too deep, or takes too much work: see [Limits](../limits/). Nothing was stored. |
| 429 | Too many requests from one caller or address in a minute. `Retry-After` says when to try again. Nothing was done. See [Limits and quotas](../limits/#request-rates). |
| 503 | Too many writes are waiting on one resource. `Retry-After` is set. Nothing was written. |
| 507 | The persona's storage is full: the write would pass its quota. The problem body has `code` `quota_exceeded`. Nothing was written. See [Storage quota](#storage-quota). |

## Shape violations

An HTTP 422 from a shape check has `detail` and a `violations` array of at most 100 entries. Each entry has `shape`, `kind`, `focus`, `path`, `property`, `message`, and sometimes `value`. `kind` is one of `MISSING`, `CARDINALITY`, `DATATYPE`, `UNPARSEABLE`, `NOT_IN_ENUMERATION`, `NOT_AN_IRI`, `INVALID_SUBPROXY`, `MIN_LENGTH`, `LINK_TARGET`, `OWN_NODE`, and `SHAPE_WITHDRAWN`. `MIN_LENGTH` is a text shorter than the property's `hsd:minLength`. `LINK_TARGET` is a link to a document of a class the property's `hsd:class` does not allow. `OWN_NODE` means that no node of the shape's class is the document itself: give that node `"@id": ""`. `SHAPE_WITHDRAWN` means Hypersona [withdrew that version](../../shapes/versions/#when-hypersona-withdraws-a-version): save with the version its message names. Something that already declared the version can still be changed.

Over MCP the same `detail` and `violations` are the text of the tool error.

## Storage quota

Each persona's storage holds at most 1 GB (1,073,741,824 bytes of documents and their metadata together) and 100,000 data resources. Containers and metadata do not count towards the 100,000. Hypersona can raise both for an account on request.

A write that would go past either limit is refused with `507 Insufficient Storage`. Over MCP it is a tool error with the same sentence. The problem body has:

| Field | Value |
| --- | --- |
| `type` | `https://developer.hypersona.org/reference/errors/#quota_exceeded` |
| `code` | `quota_exceeded` |
| `limit` | `bytes` or `resources`: which limit the write would pass. |
| `allowed` | The limit, as a number of bytes or resources. |
| `detail` | A sentence for the person. Show it as it is. |

The answer does not say how much the storage holds. A delete always works, and so does a replacement that is the same size or smaller, so the person can make room. Ask the person to delete what they no longer need, then try again.

### quota_exceeded

"This storage is full." The write would take the persona's storage past its quota. Nothing was written.

## Persona limit

An account holds at most 3 personas, its first one included. Adding one more is refused with `409`, and nothing is made. The problem body has `type` `https://developer.hypersona.org/reference/errors/#persona_limit`, `code` `persona_limit`, `allowed`, the limit, and `higherPlan`, whether a plan on sale allows more (`false` while paid plans are not offered). Deleting a persona makes room for another.

### persona_limit

"You can have at most 3 personas. Delete one to make room for another." The account already has as many personas as it may. Nothing was made.

## OAuth errors

| Error | When |
| --- | --- |
| `invalid_client` | HTTP 401. The client is not one of the [pre-trusted clients](../oauth/#clients) and not a registered app, at `/oauth/par`, `/oauth/authorize` or `/oauth/token`. |
| `invalid_request` | A parameter is missing or malformed, a JSON body, or `grant_id` was sent. |
| `login_required` | Nobody is signed in at `/oauth/authorize`. |
| `access_denied` | The account is not approved, or the person refused on the consent screen. At a token exchange for another person's storage: the person has not let the app see what others share. |
| `consent_required` | With `prompt=none`: the persona does not allow the client yet, or not all it asks for now. |
| `account_selection_required` | With `prompt=none`: the person has several personas and the request names none. |
| `interaction_required` | With `prompt=none`: the redirect is on the person's own computer or an app's own scheme, so the person has to press Continue. |
| `invalid_scope` | The client asks for a scope it may not have, such as `owner` or `email`. |
| `unsupported_response_type` | `response_type` is not `code`. |
| `unsupported_grant_type` | `grant_type` is none of the [three the token endpoint takes](../oauth/#token). |
| `invalid_target` | `resource` is not this persona's storage or `/mcp`. At a token exchange: `resource` is no address in a storage of the service, or, for another person's storage, it is the person's own. For [several personas](../oauth/#several-personas-in-one-approval): the approval did not name that persona. |
| `invalid_authorization_details` | HTTP 400 at `/oauth/par` or `/oauth/authorize`. `error_description` says which cause it is. An `authorization_details` entry names a kind ShapeHub does not hold (a typing mistake, a version that does not exist, a bare `rdf:type`), or breaks another rule of [the request](../oauth/). Or the app asks to work while the person is away and its client ID document lists [no usable key](../../how-to/sign-in-as-a-service/#2-publish-the-public-key-in-your-client-id-document). A kind that is another account's draft passes here, and so does a withdrawn version when no other version with the same first number is left: Hypersona refuses those in the browser after the person signs in, and your app gets no answer. |
| `invalid_grant` | The code, verifier, redirect address, or refresh token does not match, was used, or has expired, or the grant is gone. At a token exchange for another person's storage also: the app is not reviewed, and the person is not one its developer invited. |

## Denial codes

A refusal you can act on names one code. Storage sends it in `WWW-Authenticate` (`error`, `error_description`, `error_uri`) and, on a 403, in the problem body (`code`). MCP sends it at the end of the tool error's text and in its `_meta["org.hypersona/denial"]` (`error`, `error_description`, `error_uri`, and the `approval_url` when the person can approve). OAuth sends it as `error`. The `error_description` is a sentence written for the person: show it as it is.

A read your grant does not cover is a plain 404, the same as a resource that does not exist. It never says that the resource is there.

### consent_required

"Hypersona needs your OK before this app or agent can use this kind of data."

The kind of data is not on your grant, or the person turned the grant off. Over MCP the error carries an approval link: show it to the person, and retry the same call after they approve. Over storage, ask the person to open Hypersona and allow it. A 404 that carries this code means your grant opens nothing there: either it gives nothing at all, or it does not let you list or search those kinds of data.

### insufficient_scope

"This app or agent may use this data, but needs your OK for what it tried to do with it."

Your grant covers this kind of data for another action, for example reading but not writing, or adding but not reading. Ask the person to allow the action. Over MCP the error carries the approval link.

The same code answers a change that takes away a kind the data declares when your grant reaches that kind only through a broader one. No approval link comes with it: keep the kind, or ask the person to give you that kind itself.

### invalid_token

"This connection to Hypersona has ended. Connect again to continue."

The token has expired, was revoked, its grant reached the end date the person chose, or it is for another place. Get a new token. A 401 without any code means no credential was sent: start sign-in at the `resource_metadata` address in the challenge.

### invalid_client

"Hypersona does not know this app yet, so it cannot connect. Use an agent Hypersona lists, or ask the app developer to register it."

The app is not registered, or not reviewed and its developer did not invite the person. The agents that connect with no registration are listed in [Connect an agent over MCP](../../agents/mcp/#agents-that-can-connect). For any other app, nothing the person does fixes this: the app's developer [registers it](../oauth/#your-own-app).

### login_required

"Sign in to Hypersona, then try again."

Nobody is signed in at the authorization endpoint. Send the person to sign in. When the person's browser opens the authorization endpoint itself, Hypersona shows its sign-in page and no error.

### invalid_target

"This app asked for a place in Hypersona it cannot use."

`resource` is not this persona's storage or `{base}/mcp`. Ask for an allowed `resource`.

## Limits

Every numeric limit, from request rates to body sizes and token lifetimes, is on [Limits and quotas](../limits/).

## SDK errors

The TypeScript client turns a non-OK storage response into `LwsError`. A failed JSON Schema pre-check, before the request, is `ClientViolationError`. A document that does not fit the binding is `ShapeMismatchError`. OAuth failures are `OAuthError`, whose `description` is the server's `error_description`. Neither it nor the message includes the code, the PKCE verifier, the state, or the token. Details are on [TypeScript SDK](../../reference/typescript-sdk/).
