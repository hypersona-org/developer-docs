---
editUrl: false
next: false
prev: false
title: "Problem"
---

## Properties

### code?

> `optional` **code?**: [`ProblemCode`](/reference/api/type-aliases/problemcode/)

The code, from the problem body, or a denial code from the `WWW-Authenticate` challenge.

***

### detail?

> `optional` **detail?**: `string`

For a denial, the server's sentence for the person. Show it as it is.

***

### instance?

> `optional` **instance?**: `string`

The address of this occurrence of the problem, when the server gave one.

***

### retryAfter?

> `optional` **retryAfter?**: `number`

Seconds to wait before trying again, from `Retry-After` (a 429 or 503 sets it).

***

### status

> **status**: `number`

***

### title?

> `optional` **title?**: `string`

***

### type?

> `optional` **type?**: `string`

The problem type, an address that documents the problem (RFC 9457).

***

### violations?

> `optional` **violations?**: [`ServerViolation`](/reference/api/interfaces/serverviolation/)[]
