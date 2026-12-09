---
editUrl: false
next: false
prev: false
title: "Token"
---

## Properties

### accessToken

> **accessToken**: `string`

***

### expiresAt?

> `optional` **expiresAt?**: `number`

Epoch milliseconds, absent when the server gave no `expires_in`.

***

### name?

> `optional` **name?**: `string`

`name` of the ID token, the persona's name, when the server gave one. Text to show, not an identifier.

***

### refreshToken?

> `optional` **refreshToken?**: `string`

The refresh token the server gave with the access token. The session trades it for the next access token when
this one expires; each refresh token works once.

***

### subject?

> `optional` **subject?**: `string`

`sub` of the ID token, the address of the persona's identifier document. Present after an `openid` request.

***

### tokenType

> **tokenType**: `"Bearer"`
