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

With `multiplePersonas` it holds one connection per persona, each with its own record in the store and its own
refresh, so two tabs that refresh two personas never write over each other. It then fires `personas-changed`.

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

The persona and storage the person connected, for a session that named no resource. With `multiplePersonas` it is
the first of `personas()`, and `token()` and `fresh()` are for its storage.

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

With `multiplePersonas` it signs out of every persona.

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

### personas()

> **personas**(): [`ConnectedPersona`](/reference/api/interfaces/connectedpersona/)[]

The personas the app is connected to, each with what `createClient` takes. Switching to another one is choosing
another entry, so it needs no request. With `multiplePersonas` these are the ones the person allowed, in the order
they were added; without it, the one of `connection()`. Empty before a connection and after signing out.

When a page closed before the app had the connection of every persona, the first call on the next page asks for the
rest, and `personas-changed` says when they are there.

#### Returns

[`ConnectedPersona`](/reference/api/interfaces/connectedpersona/)[]

***

### refused()

> **refused**(`token`, `url`): `void`

For a persona of `personas()`: its storage refused this token before it expired, which is how the server answers
once the person turned the app off there. Asking for the next token tells. When that is refused too, the persona
leaves the list now and not when the token expires. A session for one persona does nothing: its app sees the `401`.

#### Parameters

##### token

`string`

##### url

`string`

#### Returns

`void`

#### Implementation of

[`TokenSource`](/reference/api/interfaces/tokensource/).[`refused`](/reference/api/interfaces/tokensource/#refused)

***

### sourceFor()

> **sourceFor**(`url`): [`TokenSource`](/reference/api/interfaces/tokensource/)

The tokens for a request to `url`. With `multiplePersonas` those are of the persona whose storage it is in, so a
client made with the session itself never sends one persona's token to the storage of another, also not after the
person turned the app off in the first. For an address in no storage they are the first one's.

#### Parameters

##### url

`string`

#### Returns

[`TokenSource`](/reference/api/interfaces/tokensource/)

#### Implementation of

[`TokenSource`](/reference/api/interfaces/tokensource/).[`sourceFor`](/reference/api/interfaces/tokensource/#sourcefor)

***

### start()

> **start**(`options?`): `Promise`\<[`AuthorizationRequest`](/reference/api/interfaces/authorizationrequest/)\>

Builds the authorization request to send the person to. A string argument is the `resource_metadata` URL, as
before. Without a resource the request names the storage of the remembered persona as `login_hint`, or
its identifier when no storage is known, unless `options.loginHint` names another or the session asks every time.
With `multiplePersonas` it names the first one that is still connected.

#### Parameters

##### options?

`string` \| [`StartOptions`](/reference/api/interfaces/startoptions/)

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

> **visit**(`storage`): [`VisitSource`](/reference/api/type-aliases/visitsource/)

A token source for another persona's storage that shares something with this person: trades this
session's own access token for a short visit token (RFC 8693 token exchange, `resource` the other storage) and
trades again shortly before it lapses. Pass it as `auth` to `createClient({ storage, auth: session.visit(storage) })`
to read, and where the sharer allowed it change, add or remove, what is shared. The server checks every request
against the share and the app's own grant, so a stopped share closes the next read.

`fresh()` throws an `OAuthError`: `access_denied` while the person has not let the app see what is shared with them,
`invalid_target` for an address that is no other persona's storage, `invalid_grant` once the app's own grant ended.

With `multiplePersonas` it is for what is shared with the first of `personas()`. Each entry there has a `visit` of
its own.

#### Parameters

##### storage

`string`

#### Returns

[`VisitSource`](/reference/api/type-aliases/visitsource/)
