---
editUrl: false
next: false
prev: false
title: "Storage"
---

## Properties

### homes?

> `optional` **homes?**: `string`

Where the server answers the home folder of a shape, `{storage}/types/homes`. A server without it answers
`404` there, and the SDK falls back to the folder's title.

***

### notifications?

> `optional` **notifications?**: `string`

The notification service, when it offers `EventStreamSubscription`.

***

### root

> **root**: `string`

***

### search?

> `optional` **search?**: `string`

***

### webhooks?

> `optional` **webhooks?**: `string`

The notification service, when it offers `WebhookSubscription`.
