---
editUrl: false
next: false
prev: false
title: "SharedByMe"
---

## Properties

### more

> **more**: `boolean`

True when the oldest shares were left out: a share that is missing here is then not one that was stopped.

***

### permission

> **permission**: `boolean`

Whether the person lets the app see who they share with, so that `to` is there for the shares they sent to a handle
since. Hypersona asks the person only when the session has `shareRecipients: true`; in any other app this is false.

***

### shared

> **shared**: [`SharedByMeEntry`](/reference/api/interfaces/sharedbymeentry/)[]

The shares, newest first.
