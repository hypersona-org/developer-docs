---
editUrl: false
next: false
prev: false
title: "TokenSource"
---

## Methods

### fresh()?

> `optional` **fresh**(): `Promise`\<`string` \| `undefined`\>

The current access token, first trading the refresh token for a new one when it expired or is about to.
`bearerFetch` uses it when the source has it.

#### Returns

`Promise`\<`string` \| `undefined`\>

***

### refused()?

> `optional` **refused**(`token`, `url`): `void`

Hears that a request to `url` with this token was answered `401`. `bearerFetch` calls it, and waits for nothing.

#### Parameters

##### token

`string`

##### url

`string`

#### Returns

`void`

***

### sourceFor()?

> `optional` **sourceFor**(`url`): `TokenSource`

The source for a request to `url`, when this one holds the tokens of several storages. `bearerFetch` asks it.

#### Parameters

##### url

`string`

#### Returns

`TokenSource`

***

### token()

> **token**(): `string` \| `undefined`

The current Hypersona access token, or undefined when there is none or it expired.

#### Returns

`string` \| `undefined`
