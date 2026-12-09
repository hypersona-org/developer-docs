---
editUrl: false
next: false
prev: false
title: "TypegenInput"
---

## Properties

### bindingModule?

> `optional` **bindingModule?**: `string`

Module the generated file imports `ShapeBinding` from. Default `../shape.js`, which fits a file
inside this package. A file generated into an app names the package, `@hypersona-org/sdk`.

***

### concepts?

> `optional` **concepts?**: `unknown`

Optional SKOS concept scheme in expanded JSON-LD.
`skos:prefLabel` and `skos:definition` become JSDoc. They are not part of the binding.

***

### context

> **context**: `unknown`

JSON-LD context document served at `.../{Name}.context.jsonld`.

***

### iri

> **iri**: `string`

Shape IRI, as published by ShapeHub, `<package IRI>/<version>#<Name>`.

***

### schema

> **schema**: `unknown`

JSON Schema 2020-12 document served at `.../{Name}.schema.json`.

***

### slug

> **slug**: `string`

***

### version

> **version**: `string`
