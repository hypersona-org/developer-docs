---
editUrl: false
next: false
prev: false
title: "Rest"
---

> **Rest** = `Record`\<`string`, `unknown`[]\>

What a document says beyond the shape, as expanded JSON-LD (full IRIs as keys). Another app or agent may have stored
it. The SDK keeps it as read and writes it back on `update`, so changing a document never drops what it does not know:
- the properties the shape does not name and the node's types besides its class (`@type`);
- `@included`: every other node the document describes, such as a person a to-do points to, as JSON-LD 1.1
  included nodes;
- `@nested`: what each nested node holds beyond its shape, its `@id`, its types and its unknown properties, matched
  back to the nested value it was read with. The SDK reads it; it is never written as it is.
