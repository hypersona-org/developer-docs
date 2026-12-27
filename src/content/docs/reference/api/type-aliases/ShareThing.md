---
editUrl: false
next: false
prev: false
title: "ShareThing"
---

> **ShareThing** = \{ `item`: `string`; \} \| \{ `collection`: `string`; `kinds?`: `string`[]; \} \| \{ `kinds`: `string`[]; \}

One thing to share: a single document by its address, a collection (a container of the persona's storage, whole or
only its documents of some kinds), or kinds wherever the persona keeps them. Kinds are shape IRIs, best by major
version (`https://shapehub.org/hypersona/todo@1#Todo`).
