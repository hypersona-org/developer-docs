---
editUrl: false
next: false
prev: false
title: "IssuerMetadata"
---

## Properties

### authorizationDetailsTypes?

> `optional` **authorizationDetailsTypes?**: `string`[]

RFC 9396: the types of `authorization_details` the server reads, when it lists them.

***

### authorizationEndpoint

> **authorizationEndpoint**: `string`

***

### issParameterSupported

> **issParameterSupported**: `boolean`

RFC 9207: the server says it adds `iss` to authorization responses.

***

### issuer

> **issuer**: `string`

***

### multiplePersonasSupported?

> `optional` **multiplePersonasSupported?**: `boolean`

The server lets the person pick several personas for an app that asks (`multiplePersonas`).

***

### pushedAuthorizationRequestEndpoint?

> `optional` **pushedAuthorizationRequestEndpoint?**: `string`

RFC 9126: where a client pushes an authorization request, when the server names it.

***

### revocationEndpoint?

> `optional` **revocationEndpoint?**: `string`

RFC 7009: where `disconnect()` revokes the tokens, when the server names it on its own origin.

***

### sharedWithMeSupported?

> `optional` **sharedWithMeSupported?**: `boolean`

The server asks a person whether an app may use what others share with them only when the app says so (`sharedWithMe`).

***

### shareRecipientsSupported?

> `optional` **shareRecipientsSupported?**: `boolean`

The server can ask a person whether an app may see who they share with from it (`shareRecipients`).

***

### tokenEndpoint

> **tokenEndpoint**: `string`
