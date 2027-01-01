---
editUrl: false
next: false
prev: false
title: "PersonaChangedDetail"
---

`detail` of `persona-changed`. The app clears what it kept from the previous persona's storage. The event fires
when the identifier or the storage differs from the connection before: one identifier can connect several storages.

## Properties

### connection

> **connection**: [`Connection`](/reference/api/interfaces/connection/)

The persona now in use.

***

### previous

> **previous**: `string`

The `sub` of the connection before. It can equal the new one when only the storage changed.

***

### previousStorage?

> `optional` **previousStorage?**: `string`

The storage of the connection before, when the session knew it.
