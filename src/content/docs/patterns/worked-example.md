---
title: "One to-do, an app, and an agent"
description: "An app stores a to-do, an agent marks it done, and the app's next write is told the document changed. Every request and response is from a real run."
mode: explanation
verified:
  commit: 95dafa2e48fd925212222a57854871524aab162b
  evidence: "The requests and responses were sent again on 3 Dec 2026 against an instance of this commit in the sandbox profile, with the persona's own hs_ key in place of the two grant tokens: the create with the @ shape and context addresses, the 422, find with todo@1#Todo, update_facts, the 412 and the stored form after it. The stored form after update_facts ran again on 3 Dec 2026 at 92483d4 (sandbox): since PR 740 it keeps the own node as an empty @id and the @ context address. The find answer is shown for that one document. Earlier, at 34127fa, the same flow ran with sign-in required (JDK 25, PostgreSQL 16, a stand-in identity provider in place of Google). Every request on this page was sent and every response is the one received, with addresses shortened. The app's requests were sent with a signed-in session, and the agent's with an MCP access token. The grant was inserted into the database by hand, because no screen creates one. The lines on how a first grant is reached were updated for PR #104 and checked against its tests (AuthorizationServerTest), not run against an instance. On 4 Dec 2026 the shape and package addresses were changed to ShapeHub's own, https://shapehub.org (THU-860): read in code, and ran in ShapeHubOwnHostTest and the SDK tests against a test server. Not run against the hosted service, where shapehub.org answers once its DNS record and the release with THU-860 are live. On 22 Dec 2026 every request on this page was sent again with todo 1.5.0 to a local server at bbb5d49c (8.3.0, sandbox profile, ShapeHub at https://shapehub.org), with the persona's own hs_ key: the answers are the same but for the version. The spelling of the shape in the detail line was updated on 2 Jan 2027: read in code at 8.10.0 (ShapeView), and ran there in ShapeHubOwnHostTest."
---

An app and an agent can work on the same document because the store, not either client, holds it. This page follows one to-do through four moments: the app writes it, the store refuses a bad one, the agent completes it, and the app finds out. The requests and responses are from a real run, with addresses shortened.

`{base}` is the address of the Hypersona service. `{persona}` is the persona id. Both clients hold a token for the same persona.

## The app stores a to-do and declares its shape

The app posts a JSON-LD document to a container and names the `Todo` shape in a `Link` header.

```http
POST {base}/p/{persona}/r/{container}
Authorization: Bearer <storage token>
Content-Type: application/ld+json
Link: <https://shapehub.org/hypersona/todo@1.5.0#Todo>; rel="http://purl.org/dc/terms/conformsTo"

{"@context": "https://shapehub.org/hypersona/todo@1.5.0/Todo.context.jsonld",
 "@id": "",
 "@type": "Todo",
 "name": "Pay rent",
 "actionStatus": "PotentialActionStatus",
 "dateCreated": "2026-11-04T10:00:00Z"}
```

```http
HTTP/1.1 201 Created
ETag: "1"
Location: {base}/p/{persona}/r/ad4f802c-abd4-4b54-9206-7cdb01847296
```

The `ETag` is the version. From now on every write to this document is checked against the shape, whichever client sends it.

Name the to-do `"@id": ""`. A relative IRI resolves against the document's own address, so the to-do is `{base}/p/{persona}/r/ad4f802c-…`, the same IRI a listing and a search give. Without an `@id` it is an anonymous node, and another client cannot name it when it changes a fact.

## The store refuses a to-do that breaks the shape

The same request with no `name` and a status the shape does not list, `"actionStatus": "Maybe"`, stores nothing.

```http
HTTP/1.1 422 Unprocessable Entity
Content-Type: application/problem+json

{"title": "Unprocessable Entity", "status": 422,
 "detail": "The content does not conform to [https://shapehub.org/hypersona/todo@1.5.0#Todo]: 2 violations",
 "violations": [
  {"shape": "https://shapehub.org/hypersona/todo@1.5.0#Todo", "kind": "MISSING",
   "path": "name", "message": "Value is missing", …},
  {"shape": "https://shapehub.org/hypersona/todo@1.5.0#Todo", "kind": "NOT_IN_ENUMERATION",
   "path": "actionStatus", "value": "{base}/p/{persona}/r/Maybe", "message": "Not a member of TodoStatus", …}]}
```

Each violation also carries the property and the node it is about, shortened here to `…`.

## The agent finds the to-do and completes it

The agent does not know the address. It asks the type index for documents of any 1.x version of the shape, with the `find` tool:

```json
{"shape": "https://shapehub.org/hypersona/todo@1#Todo"}
```

```json
{"total": 1, "items": [{"iri": "{base}/p/{persona}/r/ad4f802c-abd4-4b54-9206-7cdb01847296",
  "types": ["https://schema.org/Action", "https://www.w3.org/ns/lws#DataResource"], "version": 1}]}
```

`read` returns the document and its version. The agent then changes two facts in one write with `update_facts`, and passes the version it read:

```json
{"iri": "{base}/p/{persona}/r/ad4f802c-abd4-4b54-9206-7cdb01847296",
 "version": 1,
 "remove": {"jsonld": {"@context": "https://hypersona.org/ns/v1",
   "@id": "",
   "schema:actionStatus": {"@id": "schema:PotentialActionStatus"}}},
 "add": {"jsonld": {"@context": "https://hypersona.org/ns/v1",
   "@id": "",
   "schema:actionStatus": {"@id": "schema:CompletedActionStatus"},
   "schema:endTime": {"@value": "2026-11-05T09:00:00Z", "@type": "xsd:dateTime"}}}}
```

```json
{"iri": "{base}/p/{persona}/r/ad4f802c-abd4-4b54-9206-7cdb01847296", "version": 2, "changed": true, …}
```

The result was checked against the `Todo` shape before it was stored, the same as the app's write.

## The app learns the document changed

The app still holds version 1. Its next write says so with `If-Match: "1"`, and the store refuses it:

```http
HTTP/1.1 412 Precondition Failed
```

Nothing is written. The app reads the document again, sees version 2 with `CompletedActionStatus` and an `endTime`, and shows the to-do as done.

The stored bytes are now the agent's write, compacted again with the document's own context:

```json
{"@id": "", "@type": "Todo", "dateCreated": "2026-11-04T10:00:00Z",
 "name": "Pay rent", "actionStatus": "CompletedActionStatus", "endTime": "2026-11-05T09:00:00Z",
 "@context": "https://shapehub.org/hypersona/todo@1.5.0/Todo.context.jsonld"}
```

The document still names its node `"@id": ""` and keeps the app's context address, but the text is not what the app sent: the keys are in another order. So an app reads the document as JSON-LD, not as the exact JSON it once sent.

## What made this possible

- **One address.** Both clients used `{base}/p/{persona}/r/...`.
- **One check.** The shape was enforced on both writes.
- **One version.** The `ETag` on the HTTP side is the `version` on the MCP side.
- **One grant each.** Each client's token pointed at a grant that named the to-do type. A client without `modify` on that type is refused: an app gets HTTP 403, and an agent gets a tool error.

## What you cannot reproduce yet

In this run the grants were written into the database by hand. On the hosted service the person approves the grant on the consent screen. See [Connect with Hypersona](../../apps/connect/).
