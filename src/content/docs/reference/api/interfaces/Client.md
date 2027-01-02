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

> **authors**(`resource`): `Promise`\<[`Authors`](/reference/api/interfaces/authors/)\>

Who created a resource and who changed it last: each the person (their identifier, or that of
the persona the write was made in) and the app or agent
that wrote, read from the server's own links. A client sees them only on what it may read.

#### Parameters

##### resource

`string`

#### Returns

`Promise`\<[`Authors`](/reference/api/interfaces/authors/)\>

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

[`CreateOptions`](/reference/api/interfaces/createoptions/)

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

***

### share()

> **share**(`options`): `Promise`\<[`StartedShare`](/reference/api/interfaces/startedshare/)\>

Asks the person to share `things` with someone: posts an LWS access request on the person's storage and
answers the page to send them to. Nothing is shared until the person confirms there; they come back to `returnTo`,
which `shareOutcome` reads. Needs the app's own grant token (`auth`).

#### Parameters

##### options

[`ShareOptions`](/reference/api/interfaces/shareoptions/)

#### Returns

`Promise`\<[`StartedShare`](/reference/api/interfaces/startedshare/)\>

***

### sharedByMe()

> **sharedByMe**(): `Promise`\<[`SharedByMe`](/reference/api/interfaces/sharedbyme/)\>

The shares this app started, newest first, as far as its grant still reads them, each `waiting` or `accepted`.
A refusal is never told: it stays `waiting`. `more` is true when the oldest shares were left out.

#### Returns

`Promise`\<[`SharedByMe`](/reference/api/interfaces/sharedbyme/)\>

***

### sharedWithMe()

> **sharedWithMe**(): `Promise`\<[`SharedWithMe`](/reference/api/interfaces/sharedwithme/)\>

What other people share with the person, as far as this app may read it, by storage and by the sharer's handle.
`permission` is false until the person lets the app see it, which the consent screen asks for a session with
`sharedWithMe: true`. Open a storage with `session.visit(storage)`.

#### Returns

`Promise`\<[`SharedWithMe`](/reference/api/interfaces/sharedwithme/)\>
