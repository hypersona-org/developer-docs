---
editUrl: false
next: false
prev: false
title: "Connection"
---

What a session that named no resource learns after sign-in.

## Properties

### name?

> `optional` **name?**: `string`

The name of the persona whose storage this is, when the server gave one. It comes from the ID token: the claim
`https://hypersona.app/ns/claims#persona_name`, or `name` from a server that sends no such claim. When `subject`
names a person (`{issuer}/cid/o/{id}`), `name` is that person's and is never used: a persona without a name then
has none here. Text to show, not an identifier.

***

### storage

> **storage**: `string`

The persona's storage: from the token response's `authorization_details` when it names one, otherwise from the
`lws#Storage` service of the identifier document.

***

### subject

> **subject**: `string`

The ID token's `sub`: the identifier of the person (`{issuer}/cid/o/{id}`), the same for each of their personas, or
of the persona (`{issuer}/cid/{id}`) from a server that names it there. It is not the key
of the storage: compare `storage` to tell two connections apart.
