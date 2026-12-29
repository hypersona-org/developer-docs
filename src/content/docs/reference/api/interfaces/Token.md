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

The persona's name, when the server gave one: the ID token's persona name claim, or its `name` from a server that
sends no such claim. Text to show, not an identifier.

***

### others?

> `optional` **others?**: [`OtherPersona`](/reference/api/interfaces/otherpersona/)[]

The other personas the person let the app in with the same approval, for an app that asked with
`multiplePersonas`. The token reaches none of them: the session asks for a connection of its own in each.

***

### refreshToken?

> `optional` **refreshToken?**: `string`

The refresh token the server gave with the access token. The session trades it for the next access token when
this one expires; each refresh token works once.

***

### storage?

> `optional` **storage?**: `string`

The storage the token is for, when the token response names it in `authorization_details` (RFC 9396): the
`storage` address under the one location its `persona-data` objects give. Absent when the response has none.

***

### subject?

> `optional` **subject?**: `string`

`sub` of the ID token: the identifier of the person, or of the persona from a server that names it there. Present after an `openid` request.

***

### tokenType

> **tokenType**: `"Bearer"`
