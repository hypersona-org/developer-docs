---
editUrl: false
next: false
prev: false
title: "compatibleWith"
---

> **compatibleWith**(`one`, `other`): `boolean`

True when two shape IRIs, in either spelling, name the same shape of the same package within one major version, as
a grant and a search take it: `.../notes@1.0.0#Note` and `.../notes@1.1.0#Note` are compatible, `.../notes@2.0.0#Note`
is not. A range on either side, `.../notes@1#Note` or `.../notes@1.1#Note`, is compatible with the versions in it.
It compares names only: a shape that extends another is not compatible with it here, though a search finds it.

## Parameters

### one

`string`

### other

`string`

## Returns

`boolean`
