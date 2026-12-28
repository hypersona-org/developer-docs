---
title: "Limits and quotas"
description: "Every number that bounds what a client can do on Hypersona: storage quotas, request rates, sizes, lifetimes, notifications and publishing."
mode: reference
verified:
  commit: e17b8fa312896c4dab38d9d699682a7680da6db5
  evidence: "Read in code and configuration at this commit: HypersonaConfig quota defaults, the persona limit, the request limits (Limits, application.properties), the LWS and MCP size limits, the token lifetimes and the refresh sliding expiry (ExpiredRows), the consent and approval link lifetimes, the notification limits and the publishing limits (PackagePublishing, ShapePackage, PublishCredentials, including the publish key lifetimes). The shape publishing and check rates, the 5 MiB per developer name, the 10 drafts and the 413 for a file over 1 MiB (THU-809) ran in RequestLimitTest, RestLimitCoverageTest and PackagePublishingTest on the branch that adds them. Each ran in the server's tests named on the engineering server reference. Not measured against staging for this page. Updated 2 Dec 2026: the RDF nesting answers were read in code at 2dd21956 (ConformanceGuard, MetadataService), not run. Updated 14 Dec 2026: the circle-invite bucket (10 a minute, 40 an hour, per account) read in application.properties at hypersona-app main 0ab4021. Updated 15 Dec 2026: the MCP write limit (WriteTools.withinByteCap, hypersona.mcp.max-resource-bytes) read in code at hypersona-app main 77bf3c8. Updated 21 Dec 2026: the document and shape check limits (ParseBudget, JsonLdBudget, CheckedContent) ran in ParseBudgetTest, CheckedContentTest and CostlyDocumentTest on hypersona-app PR 1124 at 08ba0c13. Updated 22 Dec 2026: the prefixes, repeated names and values that look alike (ParseBudget, HashCrowding) ran in ParseBudgetTest on hypersona-app PR 1139 at c6da1a1b; the 500 MB for one node (CheckedContent) ran in CheckedContentTest at hypersona-app main d67e32b3. Updated 21 Dec 2026: the 100 shapes, the 100 choice lists, the limit on what a package takes to compile and too_much_work ran in PackageWorkTest and PackagePublishingTest on the branch that adds them (THU-1207), not against the hosted service. Updated 24 Dec 2026: the end of a listen stream with its token, read in code and ran in McpNoticeGrantTest at hypersona-app abae64b4; not run against staging or production. Merge once that is live. Updated 28 Dec 2026, read in code at v8.6.0 (3748da37): the limits of one search by fields and words (FieldSearch); the limit of 8 words also ran. What a search covers of one long document was read in code there, and ran in the review of this change: a word after 8,009 characters is found, one after 10,409 is not. Updated 28 Dec 2026: the values of several properties together, the names completed with a base and the prefixes kept ran in ParseBudgetTest (v8.7.0); the length of a written document, of a package in full and of its examples ran in RdfCodecWriteBackTest and PackageWorkTest, and the limits of a JSON Patch in CostlyDocumentTest (THU-1350, THU-1354), all in v8.7.1, live since 29 Dec 2026. None ran against the hosted service. Updated 30 Dec 2026, read in code and configuration at v8.8.0 and not run: the developer-document-check and share-offer buckets (application.properties), the 5 open and 30 started share requests (ShareRequests), the ten personas on one connection and the life of a request for another persona (PersonaAsks), and the life of an idempotency key. Updated 30 Dec 2026: the picture limits of prepare_upload read in code at hypersona-app 29f9965 (WaitingUploads, hypersona.mcp.upload.max-bytes) and ran in SentPicturesApiTest, and the 300 files a minute (the file-upload bucket in application.properties, UploadTurns) ran against a local server in the review of this change, not against the hosted service. That is live with the file-uploads switch on since 1 Jan 2027. Updated 31 Dec 2026: the limits of asking someone for access (AskRequests) and of handle lookups (application.properties, webfinger) read in code at v8.8.0; theAskersLimitsHoldAndSayNothingAboutAnyoneElse in AskSheetApiTest covers the first."
---

These are the limits of the beta at `https://app.hypersona.org`. `{base}` is that address. A limit you reach answers with the status in the table, and [Errors](../errors/) says what the body holds.

## Accounts and storage

| Limit | Value | Over the limit |
| --- | --- | --- |
| Personas per account | 3, the first one included | `409`, code `persona_limit` |
| Personas on one agent's connection | 10 | The page where the person adds one says so |
| Storage per persona, bytes | 1 GB (1,073,741,824 bytes of content and metadata together) | `507`, code `quota_exceeded`, `limit` `bytes` |
| Storage per persona, documents | 100,000 data resources. Containers and metadata do not count. | `507`, code `quota_exceeded`, `limit` `resources` |

A delete always works, and so does a replacement of the same size or smaller, so a full storage can be emptied. Hypersona can raise the storage quota for an account: [ask for more](../../about-the-beta/#help).

## Request rates

| What is counted | Limit | Counted per |
| --- | --- | --- |
| LWS writes (`POST`, `PUT`, `PATCH`, `DELETE` under `/p/`) | 1,200 a minute | Caller: a client token by its persona and client, a signed-in session by its account |
| MCP tool calls | 600 a minute | Caller, as for LWS writes |
| Files sent to an address from the MCP tool [`prepare_upload`](../mcp/#send-in-a-picture) | 300 a minute. Each also counts as one LWS write of the agent that asked for the address | Network address |
| `POST /oauth/par` | 30 a minute | Network address |
| `/oauth/authorize` | 60 a minute | Network address |
| `POST /oauth/token` | 60 a minute | Network address |
| Shape publishing: `POST https://shapehub.org/` (or `POST {base}/shapes`), `PUT` and `PATCH` of a version address, Publish and approving an agent's publish in the developer area, and the MCP tool `publish_package` | 10 a minute and 60 an hour | Account: every publish key of the account and its signed-in session together. Over MCP, the caller, as for tool calls. A key that does not work counts against its network address |
| Invites to an app: `POST {base}/api/admin/developer/circle` | 10 a minute and 40 an hour | Account |
| Checks of a client ID document in the developer area, a change of an app's links, logo or redirect addresses, and a request for its review | 20 a minute, together | Network address |
| Requests of an app to [share something](../../apps/share/) | 30 an hour, and 5 open at a time | App and persona |
| Requests of an app to [ask someone for access](../../apps/ask-for-access/) | 30 an hour, and 5 open at a time | App and persona, apart from requests to share |
| The same requests, over all apps of a person | 60 a day | Account |
| The same requests, over all people of an app | 300 an hour | App |
| [Handle lookups](../access-requests/#handle-lookup) | 30 a minute and 300 an hour | Network address |
| Invites to share that a person sends on Hypersona's own pages | 10 a minute and 60 an hour | Network address |
| Package checks: `POST https://shapehub.org/checks` (or `POST {base}/shapes/checks`), the check in the package editor and the MCP tool `check_package` | 120 a minute | As for publishing |

Reads, Type Search and `tools/list` are not counted. A bucket refills gradually over its period. Over a limit the answer is `429` with `Retry-After` in whole seconds. Over MCP it is a tool error whose text says when to try again.

## Sizes

| Limit | Value | Over the limit |
| --- | --- | --- |
| Request body | 16 MB | `413` |
| Listing page | 100 members | A `next` link |
| Type Search filter | 64 KiB, 16 levels of nesting | `413`, `400` |
| One [search by fields and words](../lws/#search-by-fields-and-words) | 8 conditions, 8 words and 32 values, each value or `match` at most 500 characters | `422`. Over MCP a tool error |
| What a search by fields and words covers of one document | The first 10,000 characters of text, all its text fields together, and 256 values | The rest is stored, but this search does not find it |
| JSON Patch | 1,000 operations, 32 levels of nesting, 999 steps in one path | `413` for the operations, `400` for the rest |
| Document or linkset after a JSON Patch | 16 MiB, and 999 levels of nesting | `422` |
| Work of one JSON Patch | 25,000,000 members and items of the objects and arrays on its paths, counted for each operation | `422`. Send fewer operations at once, or the whole document with a `PUT` |
| RDF nesting | 256 levels, in metadata and in a document that declares a shape | `400` for metadata, `422` for a document |
| Statements in one RDF document or its metadata | 100,000 | `400` |
| Length of one RDF document or its metadata with every name written in full | 32,000,000 characters. A prefix, a base or a JSON-LD term counts as the IRI it stands for. | `400` |
| JSON values in one JSON-LD document | 400,000, contexts included | `400` |
| One number in JSON-LD | 1,000 digits, and an exponent of 1,000 | `400` |
| Prefixes in one Turtle or TriG document | 2,000 | `400` |
| Names repeated in one JSON-LD document | 320,000,000 characters, with the names of node, property and graph counted again in each statement | `400` |
| Values that the server cannot tell apart quickly | Thousands of different values chosen to look alike to the server can be refused. Ordinary data does not come near this. | `400` |
| Work to complete the relative names of one Turtle or TriG document | In proportion to the length of the base and the steps in the names. Ordinary documents do not come near this. | `400` |
| Work to read one JSON-LD document | In proportion to its size. A document whose contexts apply many times can be refused. | `400` |
| Values of one property of one node, when the MCP `read` or `update_facts` tool or the metadata of a resource writes JSON-LD | 10,000, and less when several properties are that long: about two with 7,000 values each | `read` returns the document as text, `update_facts` answers a tool error, metadata answers `422` |
| RDF document that `read`, `update_facts` or a change of metadata writes | 32,000,000 characters with every name written in full | `read` returns the document as text, `update_facts` answers a tool error, metadata answers `422` |
| Prefix kept when the server writes Turtle or TriG back | 64 characters | Names with a longer prefix are written in full. The statements stay the same |
| Work to check one document against its shapes | 5,000,000 reads of the document's nodes, 5 seconds, or 500 MB of memory for one node | `422` without `violations` |
| Links followed from one node to the next in a shape check | About 330 to 500, depending on the shape | `422` without `violations` |
| Links on a resource, besides server-managed links | 1,000 | `422` |
| Shape violations in one answer | 100 | The rest are not listed. The check stops there, so the message says "at least" |
| Text in one shape violation | 1,000 characters for each of `focus`, `path`, `value` and `message` | The text is cut |
| Content the MCP `create_resource` and `replace_resource` tools store, and the document or metadata that `update_facts` and `set_metadata` store after the change | 10 MiB | Tool error that points at LWS |
| Picture sent in with the MCP tool [`prepare_upload`](../mcp/#send-in-a-picture) | 10 MiB, and 10 that wait on one connection | Tool error |
| Document the MCP `read` tool parses | 10 MiB | Tool error that points at LWS |
| Model the MCP `read` tool frames | 50,000 triples | Tool error that points at LWS |
| Writers waiting on one resource | 16, for up to 5 seconds | `503` with `Retry-After` |

## Lifetimes

| What | Lifetime |
| --- | --- |
| Access token from the authorization code flow | 300 seconds |
| ID token | 300 seconds |
| Access token from token exchange | 300 seconds |
| Refresh token | 30 days, renewed on each use. Each use returns a new one. An old one sent again within 30 seconds is answered once more; any later reuse ends the whole chain. |
| Sign-in on the way to the consent screen | 10 minutes from the redirect to sign in |
| Consent screen, once open | 10 minutes to decide |
| [Several personas in one approval](../oauth/#several-personas-in-one-approval) | 10 personas at most, and 10 minutes to ask for the tokens of each |
| Approval link from an agent's request | 24 hours |
| Approval link for an agent's publish | 24 hours |
| Link of an agent that asks for [another persona](../mcp/#ask-for-another-persona) | 24 hours |
| `idempotencyKey` of the MCP tool `create_resource` | A day |
| Address that takes a picture, from `prepare_upload` | 10 minutes |

## Notifications

| Limit | Value |
| --- | --- |
| Subscriptions per subscriber, in one persona | 20 |
| Topics per subscription | 100 |
| Subscription lifetime | 1 day by default, 30 days at most |
| Event stream | Ends after 1 hour; open it again |
| Event streams open at once for one persona | 32 on each server instance, then `429` with `Retry-After` |
| MCP listen streams open at once for one persona | 32 |
| MCP listen stream | Ends when its access token does, after 5 minutes at most; listen again |
| Webhook delivery timeout | 10 seconds |
| Webhook retries | From 10 seconds, doubling up to 1 hour, 8 attempts in all |
| Failed webhook deliveries in a row before the subscription is removed | 50 |

## Publishing shapes

| Limit | Value |
| --- | --- |
| Packages per developer name | 20 |
| Versions per package | 50 |
| Package file | 1 MiB. A larger file is `413` with the code `package_too_large` |
| All versions under one developer name, drafts included | 5 MiB of package files |
| Shapes in one package | 100 |
| Choice lists in one package | 100 |
| Members of a choice list a field uses | About 2,000, fewer when several shapes use the list |
| All examples in one package | About 4,000 statements together, fewer when their text is long |
| Package with every reference written in full | 8 MiB |
| Drafts per developer name | 10 at a time |
| Publish keys per account | 10 that still work |
| Publish key lifetime | 1, 7, 30 or 90 days, or 1 year, chosen when you make it |
