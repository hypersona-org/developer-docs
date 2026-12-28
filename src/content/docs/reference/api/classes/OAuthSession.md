---
editUrl: false
next: false
prev: false
title: "OAuthSession"
---

One OAuth connection: discover, start (code + PKCE), complete (state check + token exchange),
hold the token in memory. Nothing is logged, and nothing is persisted unless the host passes a
`store`; the token is only reachable through `token()`, which the bearer wrapper reads.
It fires `persona-changed` when a connection completes for another persona than the one before.

## Extends

- `EventTarget`

## Implements

- [`TokenSource`](/reference/api/interfaces/tokensource/)

## Constructors

### Constructor

> **new OAuthSession**(`options`): `OAuthSession`

#### Parameters

##### options

[`SessionOptions`](/reference/api/interfaces/sessionoptions/)

#### Returns

`OAuthSession`

#### Overrides

`EventTarget.constructor`

## Accessors

### server

#### Get Signature

> **get** **server**(): `string`

The Hypersona server this session connects to: `options.issuer` as given.

##### Returns

`string`

## Methods

### complete()

> **complete**(`callbackUrl`): `Promise`\<`void`\>

#### Parameters

##### callbackUrl

`string`

#### Returns

`Promise`\<`void`\>

***

### connection()

> **connection**(): [`Connection`](/reference/api/interfaces/connection/) \| `undefined`

The persona and storage the person connected, for a session that named no resource.

#### Returns

[`Connection`](/reference/api/interfaces/connection/) \| `undefined`

***

### disconnect()

> **disconnect**(`options?`): `void`

Signs the app out: drops the token, a pending request and the remembered persona, at once, and asks the server to
revoke the tokens (RFC 7009) so a copy of them stops working too. With `keepPersona`, the remembered persona stays,
for an app that lost its access and connects again to the same persona.

The revocation is sent in the background, best effort, with `keepalive` so it survives the page closing; its outcome
changes nothing here. Without network the server's copy lapses on its own, when the refresh token does.

It also holds against an answer still on its way: tokens of a refresh that arrive later are revoked, not kept, and
a `complete()` that is still waiting rejects with `no_pending_authorization`.

#### Parameters

##### options?

###### keepPersona?

`boolean`

#### Returns

`void`

***

### fresh()

> **fresh**(): `Promise`\<`string` \| `undefined`\>

The access token, refreshed first when it expired or expires within a minute and the server gave a refresh
token. One refresh runs at a time, also across the tabs of one browser when it has the Web Locks API: a refresh
token works once, and sending a used one again ends the connection. A refused refresh drops the connection and
keeps the remembered persona; an unreachable server keeps it, for the next try.

#### Returns

`Promise`\<`string` \| `undefined`\>

#### Implementation of

[`TokenSource`](/reference/api/interfaces/tokensource/).[`fresh`](/reference/api/interfaces/tokensource/#fresh)

***

### start()

> **start**(`options?`): `Promise`\<[`AuthorizationRequest`](/reference/api/interfaces/authorizationrequest/)\>

Builds the authorization request to send the person to. A string argument is the `resource_metadata` URL, as
before. Without a resource the request names the storage of the remembered persona as `login_hint`, or
its identifier when no storage is known, unless `options.loginHint` names another or the session asks every time.

#### Parameters

##### options?

`string` \| `StartOptions`

#### Returns

`Promise`\<[`AuthorizationRequest`](/reference/api/interfaces/authorizationrequest/)\>

***

### token()

> **token**(): `string` \| `undefined`

The current Hypersona access token, or undefined when there is none or it expired.

#### Returns

`string` \| `undefined`

#### Implementation of

[`TokenSource`](/reference/api/interfaces/tokensource/).[`token`](/reference/api/interfaces/tokensource/#token)

***

### visit()

> **visit**(`storage`): `Required`\<[`TokenSource`](/reference/api/interfaces/tokensource/)\>

A token source for another persona's storage that shares something with this person: trades this
session's own access token for a short visit token (RFC 8693 token exchange, `resource` the other storage) and
trades again shortly before it lapses. Pass it as `auth` to `createClient({ storage, auth: session.visit(storage) })`
to read, and where the sharer allowed it change, add or remove, what is shared. The server checks every request
against the share and the app's own grant, so a stopped share closes the next read.

`fresh()` throws an `OAuthError`: `access_denied` while the person has not let the app see what is shared with them,
`invalid_target` for an address that is no other persona's storage, `invalid_grant` once the app's own grant ended.

#### Parameters

##### storage

`string`

#### Returns

`Required`\<[`TokenSource`](/reference/api/interfaces/tokensource/)\>
