---
editUrl: false
next: false
prev: false
title: "ExchangeOptions"
---

## Properties

### clientId

> **clientId**: `string`

***

### code

> **code**: `string`

***

### codeVerifier

> **codeVerifier**: `string`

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

### issuer?

> `optional` **issuer?**: `string`

When set with `nonce`, the ID token's `iss` must be this issuer and its `aud` must hold `clientId`.

***

### nonce?

> `optional` **nonce?**: `string`

When set, the ID token's nonce must match. Send this only for a request that included openid.

***

### now?

> `optional` **now?**: () => `number`

#### Returns

`number`

***

### redirectUri

> **redirectUri**: `string`

***

### resource?

> `optional` **resource?**: `string`

Leave out only when the authorization request named no resource.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Timeout in milliseconds. Default 10000.

***

### tokenEndpoint

> **tokenEndpoint**: `string`
