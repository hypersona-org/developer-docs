---
editUrl: false
next: false
prev: false
title: "ListOptions"
---

## Properties

### skipped?

> `optional` **skipped?**: (`resource`, `reason`) => `void`

Called for each member `list` skips because it holds no node of this shape: a document of another kind, a file that
is not RDF, or one that cannot be parsed. Such a member never fails the listing.

#### Parameters

##### resource

`string`

##### reason

[`ShapeMismatchError`](/reference/api/classes/shapemismatcherror/)

#### Returns

`void`
