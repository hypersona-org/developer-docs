---
editUrl: false
next: false
prev: false
title: "ShapeMismatchCode"
---

> **ShapeMismatchCode** = `"not-this-shape"` \| `"missing-required"` \| `"outside-enumeration"` \| `"unreadable"`

Why a document does not fit the shape. `unreadable`: it is RDF but could not be parsed now, for example its JSON-LD
is broken or a context on another site could not be loaded. `list` skips it like `not-this-shape`; sync keeps the row
it already holds for it, so a passing failure never removes a row. `outside-enumeration`: text or a blank node stands
where a choice belongs. The address of a choice the binding does not know is no mismatch: it reads as that address.
