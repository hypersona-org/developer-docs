---
editUrl: false
next: false
prev: false
title: "ServiceSession"
---

A server-side session for a service that acts on a person's grant while they are away (LWS SSI-CID authentication).
It signs a short JWT with the service's own key, exchanges it at Hypersona's token endpoint for a 5-minute access
token to one persona's storage, and does that again when the token is about to expire. Each signed JWT is used
once. Pass it as `auth` to `createClient`, or to `bearerFetch`.

A refusal is an `OAuthError`: `invalid_grant` when the person has not let the service work while they are away,
stopped it, disconnected the app or their access ended, or when the key does not match the document;
`invalid_request` when the signed token itself is wrong. A `status` of 429 means too many token requests: Hypersona
takes 60 a minute from one network address, and each person takes one. Wait, then try the same person again.

## Implements

- [`TokenSource`](/reference/api/interfaces/tokensource/)

## Constructors

### Constructor

> **new ServiceSession**(`options`): `ServiceSession`

#### Parameters

##### options

[`ServiceSessionOptions`](/reference/api/interfaces/servicesessionoptions/)

#### Returns

`ServiceSession`

## Methods

### fresh()

> **fresh**(): `Promise`\<`string`\>

The current access token, after a new exchange when there is none or it expires within 30 seconds. When that
exchange fails for a passing reason, a token that has not expired yet is given once more.

#### Returns

`Promise`\<`string`\>

#### Implementation of

[`TokenSource`](/reference/api/interfaces/tokensource/).[`fresh`](/reference/api/interfaces/tokensource/#fresh)

***

### token()

> **token**(): `string` \| `undefined`

The current access token, or undefined when there is none yet or it expired.

#### Returns

`string` \| `undefined`

#### Implementation of

[`TokenSource`](/reference/api/interfaces/tokensource/).[`token`](/reference/api/interfaces/tokensource/#token)
