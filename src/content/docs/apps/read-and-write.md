---
title: "Read and write typed data"
description: "Create a container, post a Todo document that declares its shape, and read what the store says when the document is wrong."
mode: how-to
verified:
  commit: 95dafa2e48fd925212222a57854871524aab162b
  evidence: "The HTTP steps ran again on 3 Dec 2026 against an instance of this commit in the sandbox profile, with the persona's own hs_ key as the credential: the storage description, the container, the create with the @ shape and context addresses, the search with todo@1#Todo and the 422. Each response shown is the one received, shortened. Earlier, at 34127fa, the same steps ran with sign-in required (JDK 25, PostgreSQL 16, a stand-in identity provider in place of Google). On 4 Dec 2026 the shape and package addresses were changed to ShapeHub's own, https://shapehub.org (THU-860): read in code, and ran in ShapeHubOwnHostTest and the SDK tests against a test server. Not run against the hosted service, where shapehub.org answers once its DNS record and the release with THU-860 are live. On 22 Dec 2026 every request on this page was sent again with todo 1.5.0 to a local server at bbb5d49c (8.3.0, sandbox profile, ShapeHub at https://shapehub.org), with the persona's own hs_ key: the answers are the same but for the version. The link to the search by fields was added on 28 Dec 2026; that page has its own evidence. The spelling of the shape in the detail line was updated on 2 Jan 2027: read in code at 8.10.0 (ShapeView), and ran there in ShapeHubOwnHostTest. The 400 for an unknown context: read in code there (RdfCodec), and ran in RdfCodecTest and LwsCoreTest."
---

Store a to-do that the server checks against the shared `Todo` shape, find it again by its shape, and handle a refusal. With the SDK this is a few lines; underneath it is plain HTTP, shown step by step here.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the beta, and `{personaId}` is the persona's id. `connection.storage` is the address `session.connection()` gives after Connect; `createClient({ base, persona, auth })` works too.

## With the SDK

```js
const todos = await createClient({ storage: connection.storage, auth: session }).shape(todoShape)
const created = await todos.create({ name: 'Pay rent', actionStatus: 'PotentialActionStatus', dateCreated: new Date().toISOString() })
await todos.update(created, { ...created.data, actionStatus: 'CompletedActionStatus' })
const all = await todos.list()
```

`shape()` finds or creates the container, `create` and `update` send the shape with each write, and a refusal throws `LwsError` with the server's problem body. [Connect with Hypersona](../connect/) gets the `session`. The rest of this page is the same flow over HTTP.

## Before you start

- The persona id, from the connection. See [Connect with Hypersona](../connect/).
- A credential for that persona: an access token for the storage resource, sent as `Authorization: Bearer <token>`. In a browser where you are signed in, the session cookie works too.

## Over HTTP

1. To find the storage root, read the storage description:

   ```shell
   curl -H "Authorization: Bearer $TOKEN" "$BASE/p/$PERSONA/storage"
   ```

   Take the `serviceEndpoint` of the service whose `type` is `StorageRoot`:

   ```json
   {"id": "{base}/p/{personaId}/storage", "type": "Storage",
    "service": [
     {"type": "StorageRoot", "serviceEndpoint": "{base}/p/{personaId}/r/<root id>"},
     {"type": "TypeIndexService", "serviceEndpoint": "{base}/p/{personaId}/types"},
     {"type": "TypeSearchService", "serviceEndpoint": "{base}/p/{personaId}/types/search"}]}
   ```

2. To create a container for your to-dos, post to the root with the container type and no body:

   ```shell
   curl -i -X POST "$ROOT" -H "Authorization: Bearer $TOKEN" \
     -H 'Link: <https://www.w3.org/ns/lws#Container>; rel="type"'
   ```

   The answer is HTTP 201. `Location` is the new container.

3. To store the to-do, post it to the container and name the shape in a `Link` header:

   ```shell
   curl -i -X POST "$CONTAINER" -H "Authorization: Bearer $TOKEN" \
     -H 'Content-Type: application/ld+json' \
     -H 'Link: <https://shapehub.org/hypersona/todo@1.5.0#Todo>; rel="http://purl.org/dc/terms/conformsTo"' \
     --data '{"@context": "'"$BASE"'/shapes/todo@1.5.0/Todo.context.jsonld",
              "@id": "",
              "@type": "Todo", "name": "Pay rent",
              "actionStatus": "PotentialActionStatus",
              "dateCreated": "2026-11-04T10:00:00Z"}'
   ```

   The answer is HTTP 201 with `ETag: "1"` and the document's address in `Location`. `"@id": ""` resolves against that address, so the to-do's IRI is the document's own.

4. To confirm the store indexed it, search by shape. `todo@1#Todo` finds every 1.x version. The index is written with the document, so the search finds it at once:

   ```shell
   curl -X POST "$BASE/p/$PERSONA/types/search" -H "Authorization: Bearer $TOKEN" \
     -H 'Content-Type: application/lws-query+json' \
     --data '{"http://purl.org/dc/terms/conformsTo": ["https://shapehub.org/hypersona/todo@1#Todo"]}'
   ```

   The result lists your document with `"type": ["DataResource", "https://schema.org/Action"]`. To search by a due date or a word instead, see [Find things by their fields and words](../search/).

## The document

| Property | Rule |
| --- | --- |
| `@context` | The shape's context address, such as `https://shapehub.org/hypersona/todo@1.5.0/Todo.context.jsonld`. ShapeHub's list names it in the older slash spelling, which works too, and so does the address the file had before, `{base}/shapes/todo@1.5.0/Todo.context.jsonld`. |
| `@id` | Optional. Give one, so another client can name the to-do when it changes a fact. |
| `@type` | `Todo` |
| `name` | Exactly one. |
| `actionStatus` | `PotentialActionStatus` or `CompletedActionStatus`. |
| `dateCreated` | Exactly one date-time. |
| `endTime` | At most one date-time. |

The shape also has `due`, `starred`, `description`, `tags`, `stepOf`, `status` and `statusGroup`. All of them are optional.

## If the write is refused

**HTTP 422.** The document does not match the shape, and nothing was stored. The body lists each violation:

```json
{"status": 422,
 "detail": "The content does not conform to [https://shapehub.org/hypersona/todo@1.5.0#Todo]: 2 violations",
 "violations": [
  {"shape": "https://shapehub.org/hypersona/todo@1.5.0#Todo", "kind": "MISSING",
   "path": "name", "message": "Value is missing", …},
  {"shape": "https://shapehub.org/hypersona/todo@1.5.0#Todo", "kind": "NOT_IN_ENUMERATION",
   "path": "actionStatus", "message": "Not a member of TodoStatus", …}]}
```

Fix the document and send it again.

**HTTP 400.** The document could not be read, so nothing was stored. The usual cause is a `@context` Hypersona does not know; the answer names it. Hypersona loads no context from the web, so use the one of the shape, as in the table above.

**HTTP 403.** Your token's grant does not allow creating this type.

**HTTP 401.** The token is missing, expired, or issued for another resource.

## If you leave the shape out

A document posted without the `Link` header is stored without a check. Its `@type` does not select a shape. Only the declaration does.

The JSON Schema at `https://shapehub.org/hypersona/todo@1.5.0/Todo.schema.json` checks the JSON text, and the server checks the RDF the document parses to. They can disagree on unusual spellings, so write the plain form shown here.

## The container comes with the shape

A shaped document needs a container. The container is a location. Other clients find the documents by type search on the shape, not by passing the container URL around.

To create the container, `POST` to the storage root with:

`Link: <https://www.w3.org/ns/lws#Container>; rel="type"`

A consent token is allowed to do that when its grant includes create on the shape.

Each shape also has a home folder, where an agent's documents go when it names no container. Ask for it, and have it made, at `{base}/p/{persona}/types/homes`:

- `GET ?shape=<shape IRI>` answers `{"shape": "…", "container": "…"}`, or 404 when there is none yet or your grant does not include read on the shape.
- `POST` with `{"shape": "<shape IRI>"}` answers the home, made now when there is none: an empty folder in the storage root, titled with the kind's plural, such as "Memories". A folder you made yourself never becomes the home; it stays an ordinary folder, and type search still finds its documents. It needs create on the shape, and it never moves an existing home.

When the person grants your app create on a shape, Hypersona makes the home right away. The Type Index at `{base}/p/{persona}/types` lists it beside the shape's class, before anything of that kind is stored, with the Solid Type Index terms `solid:forClass` and `solid:instanceContainer`. A client that speaks only Linked Web Storage or Solid can find where to write there and never has to make a folder.

The home also carries `Link: <shape>; rel="https://hypersona.org/ns#homeOf"` on `GET` and `HEAD` and in its linkset. Hypersona sets that link, and no client can change it. Every other folder is an ordinary collection and has none.

Each folder below the root also lists the shapes of the documents it holds, at any depth, as `Link: <shape>; rel="https://hypersona.org/ns#holds"`. The SDK reads every folder that holds your shape, whatever its title.

The TypeScript SDK does this inside `client.shape()`, so your app and agents use the same folder. Find a folder through its home, not by its title.

These creates are refused:

- Create on `https://www.w3.org/ns/lws#Container` alone is HTTP 403. Nothing is stored.
- A grant with no create on a shape (read only, discover only, expired, revoked, or a grant id the token does not match) is HTTP 403.
- No credential, a blank `grant_id`, or a token for another persona is HTTP 401. A missing `grant_id` is not the owner.
- A container `POST` that also sends `conformsTo` is HTTP 422. A container has no content to check against a shape.
- A document of a shape the grant does not create stays HTTP 403. Creating the container does not add that permission.
- Replacing or deleting the document still needs modify or delete on the shape.

The client may then give that new container its title, once, with a `PUT` of its metadata that holds only a `dcterms:title`. That works only while the container is under two minutes old, still empty and untitled. Renaming a container, titling an older one, or writing other metadata needs modify on the grant like any other write, and reading the metadata of a container typed with an application type needs read on that type.

`ShapeContainerGrantTest` states those statuses. This page did not send the requests.

More verbs and limits are in [LWS paths, verbs, and limits](../../reference/lws/). The idea is in [Shapes](../../shapes/).
