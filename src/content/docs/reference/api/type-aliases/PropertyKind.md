---
editUrl: false
next: false
prev: false
title: "PropertyKind"
---

> **PropertyKind** = `"string"` \| `"date"` \| `"dateTime"` \| `"boolean"` \| `"integer"` \| `"number"` \| `"decimal"` \| `"enum"` \| `"iri"` \| `"node"`

How a property's value is read and written. `iri` is a link to another resource or node, given as its IRI. `node` is
a nested node described by `properties`, stored in the same document. `decimal` is an `xsd:decimal`, read and written
as text such as `"12.50"`, so that no digit is lost the way a JavaScript number can lose one.
