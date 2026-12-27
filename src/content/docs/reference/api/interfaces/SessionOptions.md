---
editUrl: false
next: false
prev: false
title: "SessionOptions"
---

## Properties

### access?

> `optional` **access?**: [`AccessRequest`](/reference/api/interfaces/accessrequest/) \| [`AccessRequest`](/reference/api/interfaces/accessrequest/)[]

What the app asks for. When set, `start` pushes the request to the server first (RFC 9126, with
RFC 9396 authorization details) and the address it returns carries only the client id and the
`request_uri`. The server must name a pushed authorization request endpoint. A list sends one
authorization detail per entry, for example read on one kind next to read and create on
another. Give the purpose on one entry, or the same purpose on each.

***

### clientId

> **clientId**: `string`

***

### fetch?

> `optional` **fetch?**: \{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

#### Call Signature

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

##### Parameters

###### input

`RequestInfo` \| `URL`

###### init?

`RequestInit`

##### Returns

`Promise`\<`Response`\>

#### Call Signature

> (`input`, `init?`): `Promise`\<`Response`\>

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

##### Parameters

###### input

`string` \| `Request` \| `URL`

###### init?

`RequestInit`

##### Returns

`Promise`\<`Response`\>

***

### issuer

> **issuer**: `string`

Hypersona issuer. Discovery fails if the resource names a different one.

***

### now?

> `optional` **now?**: () => `number`

#### Returns

`number`

***

### persona?

> `optional` **persona?**: `PersonaMode`

Which persona a new connection starts with, for a session that names no resource. `remember` (the default) keeps
the persona of the last connection with the session record and names its storage as the `login_hint` of the next `start`:
after a token expires the person comes back to the same persona, with no question when it still allows the app.
`ask` keeps no persona and makes every `start` ask which one, for shared devices or apps where people switch often.

***

### redirectUri

> **redirectUri**: `string`

***

### resource?

> `optional` **resource?**: `string`

Resource being connected to, for example `{base}/p/{persona}/storage`. Leave it out when the
app does not know the persona: the session then asks for `openid`, the person picks the persona
on the consent screen, and `connection()` names that persona and its storage afterwards.

***

### store?

> `optional` **store?**: [`SessionStore`](/reference/api/interfaces/sessionstore/)

Where the session keeps itself between page loads, for example `sessionStorage`. A browser app
that sends the person to the authorization endpoint in the same tab needs one: the page that
comes back is a new page, and `complete` there reads what `start` kept. The kept record holds
the PKCE verifier until the callback, and then the access and refresh tokens, so anything that can read the
store can use the connection until it is disconnected or the refresh token lapses. `localStorage` keeps the
connection when the app is closed and opened again; `sessionStorage` keeps it for one tab. Leave it out to keep
everything in memory only.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Timeout in milliseconds for each discovery and token request. Default 10000.

***

### whileAway?

> `optional` **whileAway?**: `boolean`

True asks, next to `access`, whether the app may use what it is given on its own, while the person is away: a
server that runs with a `ServiceSession`. Each entry of `access` is then sent a second time with the app itself as
its `assignee`, and the consent screen shows a "Works while you're away" switch the person can leave on or turn
off. Only for an app that hosts its own client ID document and lists a key there under `authentication`: the server
refuses the request of any other app. Needs `access`.
Someone who said no is asked again, with the switch on, at every `start` that passes it, so leave it out for them.
Someone who allowed it and stopped it is not asked again: only they can switch it on, on the app's page in
Hypersona or on the page `start({ review: true })` opens.
