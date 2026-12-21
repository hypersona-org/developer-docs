---
editUrl: false
next: false
prev: false
title: "Client"
---

## Properties

### base

> `readonly` **base**: `string`

The server base URL, without a trailing slash.

***

### lws

> `readonly` **lws**: [`Lws`](/reference/api/classes/lws/)

***

### persona

> `readonly` **persona**: `string`

The persona the storage lives under.

## Methods

### authors()

> **authors**(`resource`): `Promise`\<`Authors`\>

Who created a resource and who changed it last: each the person (their persona's identifier) and the app or agent
that wrote, read from the server's own links. A client sees them only on what it may read.

#### Parameters

##### resource

`string`

#### Returns

`Promise`\<`Authors`\>

***

### containers()

> **containers**(`parent`): `Promise`\<[`TitledContainer`](/reference/api/interfaces/titledcontainer/)[]\>

The containers directly inside `parent`, each with its `dcterms:title` when it has one.

#### Parameters

##### parent

`string`

#### Returns

`Promise`\<[`TitledContainer`](/reference/api/interfaces/titledcontainer/)[]\>

***

### contents()

> **contents**(`parent`): `Promise`\<[`Contents`](/reference/api/interfaces/contents/)\>

The containers inside `parent` with their titles, and its other members, from one listing.

#### Parameters

##### parent

`string`

#### Returns

`Promise`\<[`Contents`](/reference/api/interfaces/contents/)\>

***

### createContainer()

> **createContainer**(`parent`, `title`, `options?`): `Promise`\<[`TitledContainer`](/reference/api/interfaces/titledcontainer/)\>

Creates a container inside `parent` and gives it a title. The server lets a client with a grant
to create a shape do this; it lets that client title the container only while it is new and empty.

#### Parameters

##### parent

`string`

##### title

`string`

##### options?

`CreateOptions`

#### Returns

`Promise`\<[`TitledContainer`](/reference/api/interfaces/titledcontainer/)\>

***

### shape()

> **shape**\<`T`\>(`binding`, `options?`): `Promise`\<[`Collection`](/reference/api/interfaces/collection/)\<`T`\>\>

#### Type Parameters

##### T

`T`

#### Parameters

##### binding

[`ShapeBinding`](/reference/api/interfaces/shapebinding/)\<`T`\>

##### options?

[`ShapeOptions`](/reference/api/interfaces/shapeoptions/)\<`T`\>

#### Returns

`Promise`\<[`Collection`](/reference/api/interfaces/collection/)\<`T`\>\>
