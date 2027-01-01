---
editUrl: false
next: false
prev: false
title: "kindOf"
---

> **kindOf**(`iri`): `string`

The kind a version belongs to, as a search names it: `.../notes@1.1.0#Note` or `.../notes/1.1.0#Note` gives
`.../notes@1#Note`, every 1.x. A grant covers the same versions. Any other IRI is returned as it is.

## Parameters

### iri

`string`

## Returns

`string`
