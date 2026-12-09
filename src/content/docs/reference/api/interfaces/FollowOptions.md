---
editUrl: false
next: false
prev: false
title: "FollowOptions"
---

## Properties

### onOpen?

> `optional` **onOpen?**: () => `void`

Called each time a stream opens, the first time and after every reconnect. Nothing missed while no stream was
open is sent again, so read what you show again here.

#### Returns

`void`

***

### retry?

> `optional` **retry?**: `number`

The first wait before opening the stream again after it failed, in milliseconds. Default 1 second.

***

### retryMax?

> `optional` **retryMax?**: `number`

The longest wait between attempts, in milliseconds. Default 60 seconds.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Ends following: the stream closes, and the subscription `follow` made is removed.
