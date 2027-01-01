---
editUrl: false
next: false
prev: false
title: "AuthorizationRequest"
---

Same field names as `HConnectAuthorizationRequest` in the design system's Connect button.

## Properties

### authorizationEndpoint

> **authorizationEndpoint**: `string`

***

### clientId

> **clientId**: `string`

***

### codeChallenge

> **codeChallenge**: `string`

***

### codeChallengeMethod

> **codeChallengeMethod**: `"S256"`

***

### codeVerifier

> **codeVerifier**: `string`

***

### href

> **href**: `string`

***

### issuer

> **issuer**: `string`

***

### loginHint?

> `optional` **loginHint?**: `string`

The persona the request names (OIDC `login_hint`), when it names one.

***

### nonce?

> `optional` **nonce?**: `string`

***

### prompt?

> `optional` **prompt?**: [`Prompt`](/reference/api/type-aliases/prompt/)[]

The OIDC `prompt` values the request sends, when it sends any.

***

### redirectUri

> **redirectUri**: `string`

***

### resource?

> `optional` **resource?**: `string`

Absent when the request names no resource: the person's choice of persona decides the storage.

***

### responseType

> **responseType**: `"code"`

***

### scope?

> `optional` **scope?**: `string`

***

### state

> **state**: `string`
