---
editUrl: false
next: false
prev: false
title: "FileKind"
---

A kind of file, with the properties its metadata may say about it.

## Type Parameters

### D

`D`

## Properties

### details?

> `readonly` `optional` **details?**: `Readonly`\<`Record`\<keyof `D` & `string`, [`PropertyBinding`](/reference/api/interfaces/propertybinding/)\>\>

The metadata properties, by the name the app uses: IRI, kind (`string`, `iri`, `date`, `dateTime`, `boolean`, `integer`,
`number`, `decimal`, or `enum` with its `values`, read and written by the short name) and `many`. A nested node is
refused. Other statements in the metadata are kept as they are.

***

### iri

> `readonly` **iri**: `string`

The kind's shape IRI, which the file declares with `dcterms:conformsTo`, such as docs 1.0.0 `Document`.

***

### mediaType

> `readonly` **mediaType**: `string`

The media type of the body, such as `text/markdown`.

***

### name

> `readonly` **name**: `string`

The kind's name. The default home container is titled with it plus `s`.

***

### type?

> `readonly` `optional` **type?**: `D`

Phantom member that carries the TypeScript type. Never set at runtime.
