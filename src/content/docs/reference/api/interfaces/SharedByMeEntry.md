---
editUrl: false
next: false
prev: false
title: "SharedByMeEntry"
---

One share the app started, as far as its grant still reads what it shares.

## Properties

### state?

> `optional` **state?**: [`ShareState`](/reference/api/type-aliases/sharestate/)

Whether the other person accepted. Someone who said "Not now" stays `waiting`, so never show that as "not seen
yet". Absent when the server does not say.

***

### things

> **things**: ([`SharedThing`](/reference/api/type-aliases/sharedthing/) & `object`)[]

***

### to?

> `optional` **to?**: `object`

The handle the person shared with: present when they kept the one the app filled in (see also `permission` of
`SharedByMe`). Never there for a share sent to an email address, and gone once the other person hides their handle:
have words for a share without it, such as "Shared with someone else".

#### handle

> **handle**: `string`
