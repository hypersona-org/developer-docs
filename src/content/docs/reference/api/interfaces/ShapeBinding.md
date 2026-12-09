---
editUrl: false
next: false
prev: false
title: "ShapeBinding"
---

What the generator derived from one ShapeHub shape. It is a typing aid.
It does not validate RDF or SHACL and it does not confer any permission.

## Type Parameters

### T

`T`

## Properties

### iri

> `readonly` **iri**: `string`

***

### name

> `readonly` **name**: `string`

***

### package

> `readonly` **package**: `object`

#### slug

> `readonly` **slug**: `string`

#### version

> `readonly` **version**: `string`

***

### properties

> `readonly` **properties**: `Readonly`\<`Record`\<`string`, [`PropertyBinding`](/reference/api/interfaces/propertybinding/)\>\>

***

### targetClass

> `readonly` **targetClass**: `string`

***

### type?

> `readonly` `optional` **type?**: `T`

Phantom member that carries the TypeScript type. Never set at runtime.
