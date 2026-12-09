---
editUrl: false
next: false
prev: false
title: "bearerFetch"
---

> **bearerFetch**(`source`, `origin`, `inner?`): \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

Wraps `fetch` so that requests to `origin` carry the source's Hypersona token as a Bearer
credential. Any `Authorization` header the caller supplied is removed first, on every origin,
so a token from another party (for example an upstream Google token) is never forwarded.
Requests to other origins get no credential at all.

## Parameters

### source

[`TokenSource`](/reference/api/interfaces/tokensource/)

### origin

`string`

### inner?

\{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

## Returns

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

### Parameters

#### input

`RequestInfo` \| `URL`

#### init?

`RequestInit`

### Returns

`Promise`\<`Response`\>

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

### Parameters

#### input

`string` \| `Request` \| `URL`

#### init?

`RequestInit`

### Returns

`Promise`\<`Response`\>
