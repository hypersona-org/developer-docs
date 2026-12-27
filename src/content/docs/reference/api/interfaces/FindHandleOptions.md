---
editUrl: false
next: false
prev: false
title: "FindHandleOptions"
---

## Properties

### domain?

> `optional` **domain?**: `string`

The domain in handles on this server. By default the issuer's host without a leading `app.`, so
`https://app.hypersona.org` reads `@noor` as `noor@hypersona.org`. A handle typed with its domain keeps it.

***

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

### issuer

> **issuer**: `string`

The Hypersona server: `https://app.hypersona.org`.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`
