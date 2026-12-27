---
editUrl: false
next: false
prev: false
title: "SharedThing"
---

> **SharedThing** = \{ `kinds`: `string`[]; `scope`: `"kinds"`; \} \| \{ `collection`: `string`; `kinds?`: `string`[]; `scope`: `"collection"`; `title?`: `string`; \} \| \{ `item`: `string`; `kinds?`: `string`[]; `scope`: `"item"`; `title?`: `string`; \}

One thing shared with the person, as far as the app may read it. Kinds are shape IRIs by major version. A collection
or item may carry the sharer's `title` for it, at most 200 characters: another person's words, so show them as text
only. It is often absent (no name, nothing in it the app may read): have a fallback.
