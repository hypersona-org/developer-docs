---
editUrl: false
next: false
prev: false
title: "SharedStorage"
---

What one other persona shares with the person.

## Properties

### from?

> `optional` **from?**: `object`

Who shares, by the handle they show now; absent when they hide it. A name to show, not to tell people apart.

#### handle

> **handle**: `string`

***

### storage

> **storage**: `string`

That persona's storage: open it with `createClient({ storage, auth: session.visit(storage) })`.

***

### things

> **things**: [`SharedThing`](/reference/api/type-aliases/sharedthing/)[]
