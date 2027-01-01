---
editUrl: false
next: false
prev: false
title: "ProblemCode"
---

> **ProblemCode** = [`DenialCode`](/reference/api/type-aliases/denialcode/) \| `string` & `Record`\<`never`, `never`\>

The `code` of a problem: a [DenialCode](/reference/api/type-aliases/denialcode/), or another code the server documents, such as `quota_exceeded` on a
507 or `persona_limit` on a 409. Compare it as a string; codes can be added.
