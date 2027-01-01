---
editUrl: false
next: false
prev: false
title: "buildAuthorizationRequest"
---

> **buildAuthorizationRequest**(`input`, `material`): [`AuthorizationRequest`](/reference/api/interfaces/authorizationrequest/)

Public surface TypeDoc reads. This file is not a runtime entry.
It re-exports the package entry points in package.json and the typegen bin.

## Parameters

### input

#### authorizationEndpoint

`string`

#### clientId

`string`

#### issuer

`string`

#### loginHint?

`string`

A persona the app wants, as its storage or its own identifier (`{issuer}/cid/{id}`). A person's identifier names no persona, so the server ignores it. The server uses it only for the signed-in person's own persona.

#### nonce?

`string`

Required when `scope` contains `openid`. Ignored otherwise.

#### prompt?

[`Prompt`](/reference/api/type-aliases/prompt/)[]

#### redirectUri

`string`

#### resource?

`string`

#### scope?

`string`

Space-separated scope. A nonce is sent only when this contains `openid`.

### material

[`PkceMaterial`](/reference/api/interfaces/pkcematerial/)

## Returns

[`AuthorizationRequest`](/reference/api/interfaces/authorizationrequest/)
