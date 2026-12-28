---
editUrl: false
next: false
prev: false
title: "findHandle"
---

> **findHandle**(`handle`, `options`): `Promise`\<[`FoundHandle`](/reference/api/interfaces/foundhandle/) \| `undefined`\>

Looks a handle up with WebFinger (RFC 7033). Takes `@noor`, `noor` or `noor@hypersona.org`. Answers what the server
found, or `undefined` when nobody shows that handle: the server answers one way for every miss (a hidden handle, a
name nobody has, another domain), so neither can tell which it was. Sends no credential. A server that limits
lookups (30 a minute) answers `429`, which throws an `LwsError` with `retryAfter`; so does any other refusal.

## Parameters

### handle

`string`

### options

[`FindHandleOptions`](/reference/api/interfaces/findhandleoptions/)

## Returns

`Promise`\<[`FoundHandle`](/reference/api/interfaces/foundhandle/) \| `undefined`\>
