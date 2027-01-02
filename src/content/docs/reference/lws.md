---
title: "LWS paths, verbs, and limits"
description: "Addresses, methods, status codes, and limits for one persona's Linked Web Storage tree."
mode: reference
verified:
  commit: 091894facc12a62ce32064a3870fa45212cd6d7b
  evidence: "App 8.3.0: a grant past its end date is 401 invalid_token (BearerClaims, ran in EndedGrantKindListTest on 19 Dec 2026); any origin may read shapes, the catalog and discovery without credentials (RegisteredCors.allowAnyone, ran in RegisteredCorsTest and ShapeHubApiTest on 20 Dec 2026, and against staging on 22 Dec 2026). Cross-origin rules and todo 1.1.0 were read in code at this commit. Ran against an instance of this commit with sign-in required (JDK 25, PostgreSQL 16, a stand-in identity provider in place of Google). The storage description, container and document creation, a shape refusal, a conditional write, a listing, the type index, and type search were exercised. The remaining rows were read in code and in the engineering server reference. The loopback browser origin was read in CorsOrigins at ba07a6e, and ran in the sandbox on 13 Nov 2026. Updated 16 Dec 2026, read in code at 5f40d0f (release 7.19.0) and not run: the createdBy, createdWith, modifiedBy and modifiedWith links (LinkHeaders.authors, notify.Authorship; ran in the server test AuthorLinksTest). Updated 2 Dec 2026, read in code at 2dd21956 and not run: the write preconditions (Preconditions), the nesting limits (ConformanceGuard, MetadataService, IndexProjector), the index timing (TypeIndexer), and revocation for code-flow and exchanged tokens (ConsentBearerFilter, StoredAccessRevocation). Updated 21 Dec 2026, read in code at hypersona-app adc6da0 and not run: a search by type also finds documents that state the type but declare no shape, unchecked; a grant-limited search filters every hit by the grant's shapes (TypeIndex.searchKinds, THU-837). Updated 22 Dec 2026, read in code at hypersona-app 2e8663f9 and ran in the server test StorageDescriptionJsonTest: conformsTo in the storage description (THU-1174). Updated 23 Dec 2026, read in code at v8.4.0 and not run: the exposed response headers (RegisteredCors). Updated 24 Dec 2026: Prefer, Content-Profile and Preference-Applied over CORS, read in code and ran in RegisteredCorsTest at hypersona-app abae64b4; not run against staging or production. Merge once that is live. Updated 26 Dec 2026 for the switch to one identifier per person (HYPERSONA_OP_SUBJECT=person, THU-384), merge and release only once it is on in production. Read in code at hypersona-app v8.5.0 (ConsentTokens.authorIdentifier, AuthorLinksTest.thePersonIsNamedOnceTokensNameThePerson); not run against production. Updated 28 Dec 2026: the search by fields and words ran against an instance of v8.6.0 (3748da37) in the sandbox profile with the search on: the conditions, days, words, sort, both pages, the 400, 404, 415 and 422 answers. Access under a grant and through a share was read in code and ran in the server's FieldSearchTest. The hosted service has it on since 28 Dec 2026, stated by the team and not run there. Updated 28 Dec 2026: the links of a read, their limits and the preference are read in code at v8.7.0, the version in production since 28 Dec 2026, and ran in the server tests ReadLinksTest, PersonLinksTest, AuthorLinksTest and SharedVisitTest on the commit that release ships (THU-1226); not run against production. On 28 Dec 2026 one find with a field that to-dos do not have ran against the hosted service and answered the error that lists the fields. Updated 30 Dec 2026 for version 8.8.0, live since that day: the 401 body and the 401 on a path that is not a persona id ran against the hosted service, and so did its list of shapes with todo 1.6.0. conformsTo on each match was read in the server's reference at v8.8.0 and ran in its TypeSearchResourceTest; the 404 for a signed-in client and the to-do versions were read in code there. Neither was run against the hosted service. The 401 without a body for something that is no token ran against the hosted service that day; the expired and revoked token, and a live token on a path that is not a persona id, ran on a local server of that release in the review of this change. Updated 1 Jan 2027: a PUT takes its links only with Prefer: set-linkset (THU-836), read in code at v8.9.0, in production since that day, and ran in the server test ShapeVersionOnReplaceTest; not run against the hosted service. On 2 Jan 2027 todo 1.7.0 was read on https://shapehub.org (production, app 8.10.0)."
---

`{base}` is the address of the Hypersona service. `{personaId}` is the persona's UUID. The server follows the [LWS 1.0 core editor's draft](https://w3c.github.io/lws-protocol/lws10-core/) of 23 November 2026, which comes after the [Working Draft of 23 October 2026](https://www.w3.org/TR/2026/WD-lws10-core-20261023/). [LWS conformance](../lws-conformance/) shows how this release scores against the LWS test suites.

## Credentials

| Credential | Access |
| --- | --- |
| Access token for `{base}/p/{personaId}/storage` | What the client's grant names. |
| Access token from token exchange | What the client's grant names, for 300 seconds. |
| Signed-in session of the account that owns the persona | The persona's whole store. |

The storage description answers `GET`, `HEAD` and `OPTIONS` without a credential, so a client can check it after a 401 and before it asks for a token, as LWS discovery validation requires. A persona that does not exist is HTTP 404. Any other request with no credential is HTTP 401 with `WWW-Authenticate: Bearer realm="{base}/p/{personaId}/storage", resource_metadata="<metadata URL>"`; the realm is the audience a token for that address carries. A rejected token adds `error="invalid_token"`. The body is then `{"title":"Unauthorized","status":401,"detail":"Authentication is required"}`. A token that expired, was revoked or is no token gets no body at all, so read the reason in `WWW-Authenticate`. The body of a 401 is never the document. API keys are not accepted on the hosted service.

## Addresses

| Address | Role |
| --- | --- |
| `GET /p/{personaId}/storage` | Storage description, `application/cid`. Lists `StorageRoot`, `TypeIndexService`, `TypeSearchService`, and `NotificationService` with `subscriptionType` `EventStreamSubscription` and `WebhookSubscription`. `conformsTo` is an array that names the specifications a service implements: `https://www.w3.org/TR/lws10-core/` on the storage root, `https://www.w3.org/TR/lws10-notifications-webhook/` on the notification service, and nothing on the two index services. |
| `/p/{personaId}/r/{id}` | One resource. MCP uses the same IRI. |
| `/p/{personaId}/r/{id}/linkset` | Linkset for that resource, `application/linkset+json`. |
| The `describedby` link target | RDF metadata for that resource. |
| `GET /p/{personaId}/types` | Type index, paged. |
| `QUERY` or `POST /p/{personaId}/types/search` | Type search. Body `application/lws-query+json`, at most 64 KiB. Both methods give the same answer; use `POST` from a browser, because the hosted service's front end refuses `QUERY`. See [Type index and type search](#type-index-and-type-search). With `application/vnd.hypersona.search+json` the same address also [searches by fields and words](#search-by-fields-and-words). `Accept-Query` names both formats. |
| `GET` on a search page link | The page the `first` or `next` link names. See [Pages](#pages). |

The storage description lists no `AccessRequestService` or `AccessGrantService`: apps and agents ask their person for access through OAuth and the consent screen. To share something with another person, or to ask one for access, an app posts to the [access request service](../access-requests/).

A resource id spelled in upper case or with a trailing slash gets HTTP 308 to the canonical IRI. A path that is not a persona id is HTTP 404 for the signed-in person, and HTTP 401 for a client's token and without a credential.

## Verbs

| Request | Result |
| --- | --- |
| `POST` to a container | Stores the body with its `Content-Type`. HTTP 201 with `Location` and `ETag`. |
| `POST` with `Link: <https://www.w3.org/ns/lws#Container>; rel="type"` | Creates a container. |
| `POST` with `Link: <shape IRI>; rel="http://purl.org/dc/terms/conformsTo"` | Creates the document and declares the shape. Repeatable. |
| `GET`, `HEAD` on a document | The stored bytes and media type, with `ETag`, `Last-Modified`, and `Accept-Ranges: bytes`. One `Range` returns HTTP 206. |
| `GET` on a container | Members, with `id`, `type`, `items`, and `totalItems`, 100 a page ([Pages](#pages)). A data resource member gives its media type and size in `representations`, as `[{"format": "text/plain", "size": 5}]`. |
| `PUT` | Replaces the bytes of a document or of its metadata. `Link` headers on it are ignored. |
| `PUT` of a document with `Prefer: set-linkset` | Replaces the bytes, and takes the `Link` headers too. A `type` link adds that type. A `conformsTo` link can move the document to a newer version of its shape ([Shape check](#shape-check)). HTTP 204. A change through a share takes no links. |
| `PATCH` with `application/json-patch+json` | Patches a JSON document as it is at that moment, so a write in between is never overwritten. HTTP 204. HTTP 409 if the patch does not apply, or if other writes kept changing the document meanwhile: read it and send the patch again. HTTP 415 for a document that is not JSON. |
| `PATCH` on a linkset | Adds and removes links in the metadata. |
| `DELETE` | Removes a document or an empty container. HTTP 409 when the container has members. |

A body in an RDF media type (JSON-LD, Turtle, TriG, N-Quads), sent with `POST` or `PUT`, must parse as that type, with every JSON-LD `@context` one the service knows: it loads none from the web. Otherwise it is HTTP 400, whose `detail` names the context, and nothing is stored.

### Media types

- Listings, type search pages and subscriptions are `application/ld+json; profile="https://www.w3.org/ns/lws/v1"`, and the storage description is `application/cid`, as in the LWS drafts since 23 Nov 2026. A request with no `Accept` header gets these types too.
- A container has no other representation. An `Accept` header that admits none of these types, JSON or a wildcard, such as `text/turtle` or `application/lws+json` alone, is HTTP 406. Responses carry `Vary: Accept, Prefer`.
- `application/lws+json` and `application/lws+cid`, the types of earlier drafts, are no longer served. Read a member's media type and size from `representations`.
- A browser sends a CORS preflight before a cross-origin request with the quoted `profile` parameter. The service answers preflights for registered app origins. They may send `Prefer`, and read `Content-Profile` and `Preference-Applied` on the answer.

### Pages

Containers and type searches return 100 items a page. Every page has a `Link` with `rel="first"`, and one with `rel="next"` unless it is the last. Under a grant a page can hold fewer than 100 items and still link `next`: follow `next` until it is gone, and treat the `after` value as opaque.

A search page link carries the search, so a `GET` on it needs no body, and the same access checks apply. A link whose filter does not unpack, or whose `after` was made for another search, persona or client, is HTTP 404. A `GET` on the search address itself is HTTP 405.

### Metadata

In a metadata `PUT`, relative IRIs resolve against the metadata resource, so `<>` names the metadata and not the document it describes. Name the document by its full IRI, the target of the metadata's `describes` link. A body that says something about the metadata resource and nothing about the document is HTTP 422, and nothing is stored.

### Links

A `GET` or `HEAD` of a document or a container sends the links of its linkset as `Link` headers: the ones Hypersona sets, and the ones a person or app added, such as `license`. The linkset is the complete list. The header leaves out:

- a relation that does not fit. All links together, the ones Hypersona sets included, stay within 8 KiB and 50 links before a link that a person or app added is sent. A relation that does not fit is left out with all its targets.
- a link with a `;` in its address or relation, because some clients split it there and read a part as another link.
- `first`, `prev`, `previous`, `next` and `last` that a person or app put on a container. In the header these always come from Hypersona, as [page links](#pages).
- a link to a shape your grant does not show you.
- on something another person shared with you, every link they or their apps added.

To leave relations out, send `Prefer: return=representation; omit="describedby author"`. `type`, `up`, `linkset`, the storage link and a container's page links are always sent. To put relations first when they may not all fit, name them in `include`. The answer states what was applied in `Preference-Applied`.

### Who created it and who changed it last

A container's or a document's `GET` and `HEAD` `Link` header, and its linkset, carry links that Hypersona sets from its own record of each write. A client cannot add, change or remove them: a linkset `PATCH` that tries is HTTP 409.

| Relation | Target |
| --- | --- |
| `https://hypersona.org/ns#createdBy` | The person who created it, by the identifier their tokens carry, `{base}/cid/o/{personId}`. On an older write that did not record the person, the identifier of the persona it was made in, `{base}/cid/{personaId}`. |
| `https://hypersona.org/ns#createdWith` | The client id of the app or agent that created it. Absent when the person wrote it with no app. |
| `https://hypersona.org/ns#modifiedBy` | The person who last changed it, as for `createdBy`. |
| `https://hypersona.org/ns#modifiedWith` | The client id of the app or agent that last changed it. |

A change is a create, a replaced content, or a changed metadata, a linkset `PATCH` included. A new member in a container does not change the container. A client sees these links only on a resource it may read, and never sees a grant. The storage's owner also sees, on each `createdWith` and `modifiedWith` link, the grant the app's token used, as the target attribute `grant` (`grant="g_..."` in the header, `"grant": ["g_..."]` in the linkset). A resource Hypersona knows no writer for has none of these links: a kind's home folder that Hypersona made itself, and anything written before 22 November 2026.

### Conditional requests and caching

| Header | Answer |
| --- | --- |
| `If-Match`, `If-None-Match` | HTTP 412 or 304. |
| `If-Modified-Since` on a read | HTTP 304. |
| `If-Unmodified-Since` on a read | HTTP 412. |
| `If-Unmodified-Since` on a write without `If-Match` | HTTP 412 when the resource changed after that date, and nothing changes. With `If-Match`, the date is ignored. |

Every response has a `Link` with `rel="https://www.w3.org/ns/lws#storage"`.

Responses under `{base}/p/` are `Cache-Control: private, no-cache`. A browser may keep a copy, but asks the service before it shows it again. Send the `ETag` you hold in `If-None-Match`: an unchanged document answers HTTP 304 with no body.

## Shape check

A document whose metadata says `dcterms:conformsTo` a shape is checked on every write of its content or metadata. A failing write is HTTP 422 `application/problem+json` with up to 100 `violations`, and nothing is stored. A document that declares no shape is not checked.

On a `PUT` of a document with `Prefer: set-linkset`, a `Link` header with `rel="http://purl.org/dc/terms/conformsTo"` that names a newer version of the declared shape, at the same major version, moves the document to that version and checks the new content against it. Without the preference the document keeps its version and the new content is checked against that one. To see which version a document declares, look at the `conformsTo` link of a read. The TypeScript SDK sends the preference since 0.18.1. A replace writes the declared shape in the `@` form, whichever spelling it was saved with. It never adds a shape, and never moves to an older or another major version.

```http
PUT /p/{personaId}/r/{id} HTTP/1.1
Content-Type: text/turtle
If-Match: "<etag>"
Prefer: set-linkset
Link: <https://shapehub.org/hypersona/todo@1.5.0#Todo>; rel="http://purl.org/dc/terms/conformsTo"
```

A `PUT` reads `type` and `conformsTo` links only, as a `POST` does. LWS has such a `PUT` replace all links of the document. This service adds and moves, so the links you leave out stay, and the answer has no `Preference-Applied` header.

A Markdown, plain text, PDF or image file that declares no shape has the base kind of its media type. The service states it as a `type` link on the file's `Link` header and in its linkset. It is server-managed: a linkset `PATCH` that changes it is HTTP 409.

A write that takes away a shape the document declared, without declaring one that extends it, needs a grant that names that shape itself. Access through a broader kind is not enough: HTTP 403 `insufficient_scope`.

Some kinds require facts in the metadata, such as the title and description of an Agent skill. A `POST` cannot carry metadata, so such a kind takes two requests: `POST` the file with no shape, then `PUT` its metadata with `dcterms:conformsTo` and the required facts. The first request needs create on the base kind, so a client granted only the specific kind cannot create it this way. Over MCP, `create_resource` takes the metadata in the same call.

A consent token may `POST` a container when the grant includes create on a shape. Create on `https://www.w3.org/ns/lws#Container` alone is HTTP 403. A container `POST` that also sends `conformsTo` is HTTP 422. The container does not authorize a document of a shape the grant does not create. See [Write a document that follows a shape](../../apps/read-and-write/). Under that grant the client may set the new container's title once, with a metadata `PUT` holding only `dcterms:title`, while the container is under two minutes old, empty and untitled.

The shipped `todo` shapes are `https://shapehub.org/hypersona/todo@1.0.0#Todo` to `https://shapehub.org/hypersona/todo@1.7.0#Todo`, plus a `Status` shape from 1.3.0 on and a `StartingStatus` shape from 1.6.0 on. The older spelling with a slash, such as `https://shapehub.org/hypersona/todo/1.4.0#Todo`, still works, and names that one version, in a search too. 1.1.0 refuses an empty `name`. 1.2.0 also does, and adds the optional `due`, `starred`, `description`, and `stepOf`. 1.3.0 adds the optional `statusGroup` and `status`, and the `Status` shape for a list's own statuses. 1.4.0 adds the optional `tags`: any number of non-empty strings. 1.5.0 changes only the label people read, to "To-do". 1.6.0 publishes the four statuses every list starts with, as shared instances of `StartingStatus`, and marks the fields a to-do is [searched by](#search-by-fields-and-words). A to-do itself is the same in 1.4.0, 1.5.0 and 1.6.0. 1.7.0 adds the optional `plannedStart`, `duration`, `assignee`, `assistant`, `page`, `after` and `movesWith`. [What each version adds](../../shapes/#the-to-do-shape-version-by-version) explains them.

## Type index and type search

The index is written in the same transaction as the document, so a search finds a document as soon as its write has answered. A search by shape finds documents that declare that shape and passed its check. A search by type finds documents that contain a node of that type anywhere, so a document with a nested node is found under the nested node's type too. It also finds documents that state the type but declare no shape, which were never checked: only a search by shape returns documents that passed a shape's check. A grant-limited search by type returns only documents of shapes the grant gives, so it never includes them.

A search body names the shape with `conformsTo`, in the `@` form:

- `todo@1.5.0#Todo` matches that version, `todo@1.5#Todo` every 1.5.x, and `todo@1#Todo` every 1.x. Each also matches what was saved under a shape that extends it.
- A term in the older slash form, `todo/1.5.0#Todo`, matches that version only.
- A term that names no shape ShapeHub holds is HTTP 422, as on a create.
- An app allowed to read a shape may also search by that shape's type, and gets only the resources of that shape and of the shapes that extend it.

A major range finds every version of a kind:

```json
{"http://purl.org/dc/terms/conformsTo": ["https://shapehub.org/hypersona/todo@1#Todo"]}
```

Each match lists in `conformsTo` the shapes it declares, always as an array and in the `@` form, such as `["https://shapehub.org/hypersona/todo@1.4.0#Todo"]`. A client that searched for a range sees the version of each match without a request for it. For a file that declares no shape it is the base kind of its media type. A match with neither has no `conformsTo`, and a container listing never has it.

For a grant-limited token, the class of a shape the grant gives read is listed. With `discover` on the grant, the index also lists other non-sensitive types, without their documents. A search by shape needs read on that shape. A search by type needs read on a shape that has the type as its class, and returns only documents of shapes the grant gives; a search by any other type is `404`. An empty search needs `discover`.

### Search by fields and words

A search with the media type `application/vnd.hypersona.search+json` also asks about the fields of a kind, and can sort. It is Hypersona's own format, because LWS keeps its filter closed to additions. [Find things by their fields and words](../../apps/search/) shows it in use.

```json
{
  "http://purl.org/dc/terms/conformsTo": ["https://shapehub.org/hypersona/todo@1#Todo"],
  "http://purl.org/dc/terms/title": [{ "match": "ghent" }],
  "content": {
    "https://schema.org/scheduledTime": [{ "gte": "2026-12-21", "lt": "2026-12-28" }]
  },
  "sort": { "content": "https://schema.org/scheduledTime", "order": "desc" }
}
```

| Member | Holds |
| --- | --- |
| `http://purl.org/dc/terms/conformsTo` | The kind, as in the LWS filter. Required with a condition on a field or with `sort`. With several shapes, a field is one that any of them marks. |
| `content` | Conditions on fields of the document, each named by its address, the property's `hsd:path`. |
| Any other address at the top | A condition on a field of the metadata. `http://purl.org/dc/terms/title` works for every kind. |
| `sort` | One date or number field, as `{"content": "<address>"}` or `{"metadata": "<address>"}`, with `"order": "desc"` for the other way. |

Each field takes a list of conditions, which must all hold:

| Condition | Works on | Finds |
| --- | --- | --- |
| A value | Fields marked `"value"` | Documents where the field has this value |
| A list of values | Fields marked `"value"` | Documents where the field has one of them |
| `{"gte", "gt", "lte", "lt"}` | Dates and numbers marked `"value"` | Values in the range. One lower and one upper bound at most. |
| `{"match": "some words"}` | Fields marked `"text"` | Documents with all these words in the field |

- **Fields.** A package [marks its searchable fields](../../shapes/package-terms/#searchable-fields). The marks of the newest version of a major count for documents of the older ones too. The content of a file is not searched, so a file kind such as `notes@1#Note` has its fields in the metadata.
- **Choices and links.** A member of a choice list is its short name or its address. A link is an absolute address.
- **Days.** On a date-time field, a day such as `2026-12-24` is the whole of that day: `lte` includes it, `gt` starts after it. A day or a time without a zone is in UTC. A list of values takes date-times only.
- **Words.** Capitals and accents do not matter. The last word may be the start of a word when it has three letters or more and nothing follows it: `inv` finds "invoice", `in` does not. Only the first 10,000 characters of a document's searchable text are looked at, all its text fields together.
- **Order.** Documents without the sort field come last. Without `sort` the order means nothing.
- **Pages.** `next` is not a link to `GET`: send the same body to it. There is no `first` link. With another body, `next` is HTTP 404.
- **Access.** The search needs read on the shape, as any search by shape does. `totalItems` counts only what the token may read. What another person shares is found by kind only: a condition on fields there is HTTP 422.
- **Delay.** A new or changed document is found about a second after the write.

A search that is not a JSON object is HTTP 400. A field that is not marked, a value that does not fit the field and a search past a [limit](../limits/#sizes) are HTTP 422, with a `detail` that says what to change.

## What a grant changes

| Request with a grant-limited token | Result |
| --- | --- |
| Read a document of a shape the grant names | HTTP 200 |
| Read any other document | HTTP 404 |
| List a container | Only the members the grant covers |
| Create, modify, or delete without that action on the shape | HTTP 403 |
| Create a document that declares no shape, other than a plain file with a kind for its media type | HTTP 403 |
| Any request after the grant is revoked | HTTP 401 `invalid_token`. A token from token exchange instead finds nothing (HTTP 404) until it expires, at most 300 seconds later. |
| Any request after the grant's end date | HTTP 401 `invalid_token`, as after a revoke, so an app asks the person to connect again rather than show an empty store. |
| Any request under another persona's path | HTTP 401 |

A signed-in person who asks for another persona's path gets HTTP 404.

## Limits

| Limit | Value |
| --- | --- |
| Listing page size | 100 |
| Request body | 16 MB. Above that, HTTP 413. |
| Type search filter | 64 KiB |
| JSON patch | 1,000 operations (HTTP 413) and 32 levels of nesting (HTTP 400) |
| RDF nesting | 256 levels. Metadata nested deeper is HTTP 400. A document that declares a shape and is nested deeper is HTTP 422. A document that declares no shape is stored as sent and not checked; one nested deeper is not indexed. |
| Links on a resource, besides server-managed links | 1,000 (HTTP 422) |
| Writers waiting on one resource | 16, for up to 5 seconds, then HTTP 503 with `Retry-After` |
| Shape violations returned | 100 |

Every other limit is on [Limits and quotas](../limits/).

Errors are `application/problem+json`. HTTP 405 lists the allowed methods in `Allow`.

## ShapeHub

`GET {base}/shapes` and the package, context, and schema addresses under it need no credential. A browser origin is allowed only when a pre-trusted or registered client has a redirect address on that origin: `https` on a public host, or `http://localhost` or `http://127.0.0.1` with the redirect's port. An allowed response exposes `Content-Profile`, `ETag`, `Link`, `Location`, `Preference-Applied`, `Retry-After`, and `WWW-Authenticate`, so an app can read why a token was refused and how long to wait. A page on any other origin may still read them: a `GET` or `HEAD` under `{base}/shapes`, `{base}/api/catalog` or `{base}/.well-known` answers `Access-Control-Allow-Origin: *` without credentials and exposes `ETag` and `Link`, so send it with `credentials: 'omit'`. Every other method and address stays closed to that origin.
