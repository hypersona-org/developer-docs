---
editUrl: false
next: false
prev: false
title: "DiscoverOptions"
---

## Properties

### fetch?

> `optional` **fetch?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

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

### issuer?

> `optional` **issuer?**: `string`

When set, discovery fails unless the resource names exactly this issuer.

***

### resource

> **resource**: `string`

Resource the client wants to use, for example `{base}/p/{persona}` or `{base}/mcp`.

***

### resourceMetadata?

> `optional` **resourceMetadata?**: `string`

Metadata URL from a 401 challenge (`resource_metadata`). Defaults to the RFC 9728 well-known URL.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Per-request timeout in milliseconds. Default 10000.
