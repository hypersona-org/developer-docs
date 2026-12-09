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

### token()

> **token**(): `string` \| `undefined`

The current Hypersona access token, or undefined when there is none or it expired.

#### Returns

`string` \| `undefined`
