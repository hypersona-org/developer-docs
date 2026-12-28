---
editUrl: false
next: false
prev: false
title: "ServiceSessionOptions"
---

## Properties

### clientId

> **clientId**: `string`

The service's client id: the `https` address of its client ID document, which is also its controlled identifier
document: its `id` is the same address and it lists the public half of `key` under `authentication`. It is the
signed token's `iss` and `sub`.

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

Hypersona issuer, for example `https://app.hypersona.org`.

***

### key

> **key**: `CryptoKey` \| `JsonWebKey`

The private key, a P-256 (ES256) or P-384 (ES384) ECDSA key: a `CryptoKey` that may sign, or a private JSON Web
Key. Keep it on the server: never ship it to a browser.

***

### keyId

> **keyId**: `string`

The `kid`: the fragment of the verification method in the identifier document (`key-1` for `{clientId}#key-1`).

***

### now?

> `optional` **now?**: () => `number`

#### Returns

`number`

***

### storage

> **storage**: `string`

The storage of the persona whose person let the service work while they are away, for example
`https://app.hypersona.org/p/{personaId}/storage`. The token is for that persona only. Take it from
`OAuthSession.connection()` of a connection your server completed itself, never from a browser: the service would
work on the data of whoever's address it was given.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Timeout in milliseconds. Default 10000.
