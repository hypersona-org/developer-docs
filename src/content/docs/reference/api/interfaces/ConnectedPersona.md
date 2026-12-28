---
editUrl: false
next: false
prev: false
title: "ConnectedPersona"
---

One persona the app is connected to. It is what `createClient` takes: `createClient(persona)`.

## Properties

### auth

> **auth**: [`TokenSource`](/reference/api/interfaces/tokensource/)

The tokens for this storage, and for no other.

***

### name?

> `optional` **name?**: `string`

The persona's name, when the server gave one. Text to show, for example in a selector, not an identifier.

***

### storage

> **storage**: `string`

The persona's storage. Compare it to tell two personas apart.

## Methods

### visit()

> **visit**(`storage`): [`VisitSource`](/reference/api/type-aliases/visitsource/)

As `OAuthSession.visit`, with the access the app has in this persona. People share with the person and not with one
persona, so every entry can list the same thing.

#### Parameters

##### storage

`string`

#### Returns

[`VisitSource`](/reference/api/type-aliases/visitsource/)
