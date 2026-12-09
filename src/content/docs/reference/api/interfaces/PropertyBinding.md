---
editUrl: false
next: false
prev: false
title: "PropertyBinding"
---

## Properties

### iri

> `readonly` **iri**: `string`

***

### kind

> `readonly` **kind**: [`PropertyKind`](/reference/api/type-aliases/propertykind/)

***

### many?

> `readonly` `optional` **many?**: `true`

Set when the property may hold several values. The typed API then exposes an array, in no particular order.

***

### minLength?

> `readonly` `optional` **minLength?**: `number`

Plain strings only: the least number of characters the shape accepts. The client refuses a shorter value before it writes.

***

### node?

> `readonly` `optional` **node?**: `object`

Nested nodes only: the nested shape's term in the context (`WorkoutSet`) and its class. A binding generated with it
writes each nested node with that `@type`, so the context's short names apply inside it and the node is typed in
the data. A binding generated before has none, and its nested nodes are written untyped, with full IRIs.

#### name

> `readonly` **name**: `string`

#### targetClass

> `readonly` **targetClass**: `string`

***

### properties?

> `readonly` `optional` **properties?**: `Readonly`\<`Record`\<`string`, `PropertyBinding`\>\>

Nested nodes only: the nested node's properties.

***

### required

> `readonly` **required**: `boolean`

***

### sensitive?

> `readonly` `optional` **sensitive?**: `true`

Set when the schema's `sensitive` annotation is `true`.
A mark only: reads and writes still include the property, and it grants nothing.

***

### values?

> `readonly` `optional` **values?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Enumerations only: short name to full IRI. The short name is what the typed API exposes.
