---
editUrl: false
next: false
prev: false
title: "Collection"
---

## Type Parameters

### T

`T`

## Properties

### also

> `readonly` **also**: readonly `string`[]

Folders this app made before the server made homes, read as well: plain collections now, whose
documents stay where they are. Empty for a collection made with `in`.

***

### container

> `readonly` **container**: `string`

***

### notifications?

> `readonly` `optional` **notifications?**: `string`

The notification service that offers event streams, when the storage description names one.

***

### root?

> `readonly` `optional` **root?**: `string`

The persona's storage root, when `shape()` read or remembered it.

***

### search?

> `readonly` `optional` **search?**: `string`

The persona's type search service, when the storage description names one. A collection made with `in` has none,
since a search is not limited to one container.

## Methods

### create()

> **create**(`data`, `options?`): `Promise`\<[`Entity`](/reference/api/interfaces/entity/)\<`T`\>\>

Stores a new document. `id` is the document's `@id`. By default it is `""`, which the server resolves against the
new resource, so the node is the resource itself and the entity's `id` is the resource IRI. With `idempotencyKey`, sending
the same create again after a lost answer gives the resource the first one stored, not a second one.

#### Parameters

##### data

`T`

##### options?

`object` & [`CreateOptions`](/reference/api/interfaces/createoptions/)

#### Returns

`Promise`\<[`Entity`](/reference/api/interfaces/entity/)\<`T`\>\>

***

### forget()

> **forget**(): `void`

Drops what `shape()` remembered for this collection, if anything, so the next `shape()` looks it up again.

#### Returns

`void`

***

### in()

> **in**(`container`): `Collection`\<`T`\>

The same shape in another container, for an app that keeps a shape in more than one place (a
to-do app with several lists). `create` writes there, and `list` reads that container's members
only, where the collection `shape()` returns reads the whole storage when the server can search.

#### Parameters

##### container

`string`

#### Returns

`Collection`\<`T`\>

***

### list()

> **list**(`options?`): `Promise`\<[`Entity`](/reference/api/interfaces/entity/)\<`T`\>[]\>

Reads every member. Members that hold no node of this shape's class are skipped, as are members that are not RDF
or cannot be parsed; `options.skipped` hears of each. A member that is of this class but invalid (missing required
value, text where a choice belongs) makes the call reject with a ShapeMismatchError, so stored data is never
silently dropped. A choice the binding does not know reads as its address (see `read`).
A document that is deleted while the call reads is left out.

#### Parameters

##### options?

[`ListOptions`](/reference/api/interfaces/listoptions/)

#### Returns

`Promise`\<[`Entity`](/reference/api/interfaces/entity/)\<`T`\>[]\>

***

### metadata()

> **metadata**(`resource`): `Promise`\<\{ `iri`: `string`; `mediaType`: `string`; `text`: `string`; \}\>

The resource's metadata document, as stored.

#### Parameters

##### resource

`string`

#### Returns

`Promise`\<\{ `iri`: `string`; `mediaType`: `string`; `text`: `string`; \}\>

***

### read()

> **read**(`resource`): `Promise`\<[`Entity`](/reference/api/interfaces/entity/)\<`T`\>\>

Reads one document. A choice the binding has no short name for, such as one a newer version of the shape added, reads
as its full address although the generated type lists the short names only. `update` writes it back unchanged.

#### Parameters

##### resource

`string`

#### Returns

`Promise`\<[`Entity`](/reference/api/interfaces/entity/)\<`T`\>\>

***

### readFetched()

> **readFetched**(`resource`, `fetched`): `Promise`\<[`Entity`](/reference/api/interfaces/entity/)\<`T`\>\>

Makes the entity of a document that was fetched already, such as one that came with a search.

#### Parameters

##### resource

`string`

##### fetched

[`Fetched`](/reference/api/interfaces/fetched/)

#### Returns

`Promise`\<[`Entity`](/reference/api/interfaces/entity/)\<`T`\>\>

***

### readIfChanged()

> **readIfChanged**(`resource`, `etag`): `Promise`\<`"unchanged"` \| [`Entity`](/reference/api/interfaces/entity/)\<`T`\>\>

Reads the resource again only when it changed since `etag`.

#### Parameters

##### resource

`string`

##### etag

`string`

#### Returns

`Promise`\<`"unchanged"` \| [`Entity`](/reference/api/interfaces/entity/)\<`T`\>\>

***

### remove()

> **remove**(`entity`): `Promise`\<`void`\>

#### Parameters

##### entity

[`Entity`](/reference/api/interfaces/entity/)\<`T`\>

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`entity`, `data`): `Promise`\<[`Entity`](/reference/api/interfaces/entity/)\<`T`\>\>

Replaces the document with `data`, keeping the entity's `rest`: what it holds outside the shape stays.

#### Parameters

##### entity

[`Entity`](/reference/api/interfaces/entity/)\<`T`\>

##### data

`T`

#### Returns

`Promise`\<[`Entity`](/reference/api/interfaces/entity/)\<`T`\>\>
