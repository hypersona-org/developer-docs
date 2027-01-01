---
editUrl: false
next: false
prev: false
title: "StartOptions"
---

What one `start` asks for, on top of the session's options.

## Properties

### loginHint?

> `optional` **loginHint?**: `string`

A persona the app knows, as the `storage` of an earlier connection. It replaces the remembered one for this start.

***

### persona?

> `optional` **persona?**: `"ask"`

`ask` asks which persona this time (`prompt=select_account`): a switch persona button. The persona now in use is marked, not preselected.

***

### resourceMetadata?

> `optional` **resourceMetadata?**: `string`

Metadata URL from a 401 challenge (`resource_metadata`), for a session with a resource.

***

### review?

> `optional` **review?**: `boolean`

True shows the consent screen even when the app is already allowed (`prompt=consent`), so the person can change what it may do.
