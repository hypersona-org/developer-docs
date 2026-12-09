---
editUrl: false
next: false
prev: false
title: "inParallel"
---

> **inParallel**\<`I`, `O`\>(`items`, `map`): `Promise`\<`O`[]\>

Maps every item with at most `PARALLEL` calls in flight, and keeps the order of `items`. Each request waits a full
round trip, so reading a listing's members one after another makes a page wait for the sum of them.

## Type Parameters

### I

`I`

### O

`O`

## Parameters

### items

readonly `I`[]

### map

(`item`) => `Promise`\<`O`\>

## Returns

`Promise`\<`O`[]\>
