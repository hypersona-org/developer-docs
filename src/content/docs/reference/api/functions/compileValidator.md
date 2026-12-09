---
editUrl: false
next: false
prev: false
title: "compileValidator"
---

> **compileValidator**(`schema`): (`document`) => [`Violation`](/reference/api/interfaces/violation/)[]

Compiles a ShapeHub JSON Schema into a client-side pre-check. Passing it is not RDF or SHACL
validity: the server remains the authority and may still refuse the write.

## Parameters

### schema

`object`

## Returns

(`document`) => [`Violation`](/reference/api/interfaces/violation/)[]
