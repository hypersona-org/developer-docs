---
editUrl: false
next: false
prev: false
title: "Entity"
---

## Type Parameters

### T

`T`

## Properties

### data

> **data**: `T`

***

### etag

> **etag**: `string`

***

### id

> **id**: `string`

IRI of the RDF node described. A document that names its node with its own resource (`"@id": ""`, what `create`
writes) or leaves it a blank node, as an agent may, gets `resource`: `update` then writes `"@id": ""` back, never a
blank node label.

***

### raw

> **raw**: `object`

The document exactly as the server returned it.

#### mediaType

> **mediaType**: `string`

#### text

> **text**: `string`

***

### resource

> **resource**: `string`

IRI of the stored resource.

***

### rest?

> `optional` **rest?**: [`Rest`](/reference/api/type-aliases/rest/)

What the document holds outside the shape, written back on `update`. Absent when it holds nothing else.
