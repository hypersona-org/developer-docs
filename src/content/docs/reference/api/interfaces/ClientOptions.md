---
editUrl: false
next: false
prev: false
title: "ClientOptions"
---

## Properties

### auth?

> `optional` **auth?**: [`TokenSource`](/reference/api/interfaces/tokensource/)

Hypersona token source, for example an `OAuthSession`. Its token is attached as a Bearer
credential to requests to `base` only; any `Authorization` header the caller's own requests
carry is removed, so no other party's token is forwarded.

***

### base?

> `optional` **base?**: `string`

Server base URL, for example `https://hypersona.example`. Leave out when you give `storage`.

***

### contextOrigins?

> `optional` **contextOrigins?**: `string`[]

More origins a stored document may load its JSON-LD `@context` from, such as `https://schema.org`. By default a
context is read only from the server's own origin (ShapeHub's address included) and `https://hypersona.org`: any
other context is never fetched, so a document another app or agent stored cannot make the reader's browser call a
host of its choosing. A context is read only at the address named: one that answers with a redirect is refused too.
A member whose context is not allowed is skipped as unreadable. Each entry is an absolute https URL (http only on
loopback and `.test` names); anything else throws a `TypeError`.

***

### fetch?

> `optional` **fetch?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Replace global `fetch`. Whatever it attaches to requests never reaches an error message.

#### Call Signature

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

##### Parameters

###### input

`RequestInfo` \| `URL`

###### init?

`RequestInit`

##### Returns

`Promise`\<`Response`\>

#### Call Signature

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

##### Parameters

###### input

`string` \| `Request` \| `URL`

###### init?

`RequestInit`

##### Returns

`Promise`\<`Response`\>

***

### persona?

> `optional` **persona?**: `string`

Persona identifier the storage lives under. Leave out when you give `storage`.

***

### storage?

> `optional` **storage?**: `string`

The persona's storage, as `session.connection()` gives it: `createClient({ storage: connection.storage, auth: session })`.
The client takes the server and the persona from it. Give either `storage`, or `base` and `persona`.
