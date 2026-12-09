---
editUrl: false
next: false
prev: false
title: "ShapeOptions"
---

## Type Parameters

### T

`T`

## Properties

### \_type?

> `optional` **\_type?**: `T`

Phantom, keeps T inferable.

***

### anywhere?

> `optional` **anywhere?**: `boolean`

Reads the shape wherever the type search finds it, with no home container: `container` is the storage root, and
nothing is created. For a kind that other apps or agents make, which this app only reads, changes or removes.

***

### container?

> `optional` **container?**: `string`

Title of the folder this app kept the shape in before the server made homes. The shape's home folder, as the server
records it, is where the app writes; that folder stays a plain collection whose documents and folders are still
read. Defaults to the kind's plural and the SDK 0.1.0 title, the shape name plus `s`. Against a server
that keeps no homes, it is the folder used, made when absent.

***

### remember?

> `optional` **remember?**: [`Remembered`](/reference/api/interfaces/remembered/)

Where to remember what `shape()` found, for example `localStorage`. With it, the next `shape()` for the same
server, persona, shape and container title answers at once, without the catalog, the storage description and the
container lookup. Only addresses are kept: the container, the type search service and the shape's context. When
a remembered container is gone, call `forget()` on the collection and `shape()` again.

***

### validate?

> `optional` **validate?**: (`document`) => [`Violation`](/reference/api/interfaces/violation/)[]

Optional client-side pre-check, for example from `@hypersona-org/sdk/validate`. Never replaces server validation.

#### Parameters

##### document

`Record`\<`string`, `unknown`\>

#### Returns

[`Violation`](/reference/api/interfaces/violation/)[]
