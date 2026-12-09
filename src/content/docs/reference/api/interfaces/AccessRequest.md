---
editUrl: false
next: false
prev: false
title: "AccessRequest"
---

What an app asks for at Connect: kinds of data and what it wants to do with them. The person
sees this on the consent screen and decides. Asking grants nothing. To ask for different actions
on different kinds, pass several: the actions of each apply to its own `datatypes` only.

## Properties

### actions

> **actions**: (`"delete"` \| `"read"` \| `"create"` \| `"modify"` \| `"discover"`)[]

***

### datatypes

> **datatypes**: `string`[]

Shape IRIs from ShapeHub. Access is asked for and given by shape only: the server refuses a
request that names anything else, such as a bare `rdf:type`.

***

### purpose?

> `optional` **purpose?**: `string`

Why the app asks, in words the person reads on the consent screen.
