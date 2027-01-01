---
editUrl: false
next: false
prev: false
title: "Writer"
---

One write's author: the person, and the app or agent it went through.

## Properties

### app?

> `optional` **app?**: `string`

The client id of the app or agent, absent when the person wrote with no app.

***

### grant?

> `optional` **grant?**: `string`

The grant the app's token used. Only the storage's owner is told.

***

### person

> **person**: `string`

The identifier of the person, `{base}/cid/o/{id}`, or of the persona the write was made in, `{base}/cid/{personaId}`.
