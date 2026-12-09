---
editUrl: false
next: false
prev: false
title: "StorageNotification"
---

One event of a stream: an LWS notification.

## Properties

### container?

> `optional` **container?**: `string`

The container a create went into, or a delete left.

***

### id

> **id**: `string`

The activity id. The same event can come twice; this is the key to tell.

***

### object

> **object**: `string`

The resource that was created, changed or deleted.

***

### published?

> `optional` **published?**: `string`

***

### type

> **type**: `string`[]

`Create`, `Update` or `Delete`.
