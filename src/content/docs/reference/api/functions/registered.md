---
editUrl: false
next: false
prev: false
title: "registered"
---

> **registered**(`iri`): `string`

The address a package is registered under, for a package, a version or a shape named at ShapeHub's own address:
`https://shapehub.org/hypersona/notes@1.1.0#Note` gives `https://hypersona.org/shapehub/notes@1.1.0#Note`, and
`https://shapehub.org/sam/recipes` gives `https://app.hypersona.org/shapes/sam/recipes`. Any other IRI is returned
as it is. Use it to compare, never to rewrite what a document or a package says.

## Parameters

### iri

`string`

## Returns

`string`
