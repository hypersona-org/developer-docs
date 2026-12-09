---
editUrl: false
next: false
prev: false
title: "findStorage"
---

> **findStorage**(`subject`, `options`): `Promise`\<[`Connection`](/reference/api/interfaces/connection/)\>

Finds a persona's storage from its identifier (the ID token's `sub`): fetches the identifier
document and takes the `serviceEndpoint` of its `lws#Storage` service. The identifier and the
storage must both be on the issuer's origin, so a token is never pointed at another party. Sends
no credentials. Any failure is a `discovery_failed` OAuthError.

## Parameters

### subject

`string`

### options

#### fetch?

\{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

#### issuer

`string`

#### timeoutMs?

`number`

## Returns

`Promise`\<[`Connection`](/reference/api/interfaces/connection/)\>
