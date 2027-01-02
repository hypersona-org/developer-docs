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

Whether the person lets the app see who they share with, so that `to` is there for the shares sent since. Hypersona
offers that only to an app that asked for it when it connected (`share_recipients`), which this SDK can't do yet:
until it can, this is false. Don't send people to Hypersona to turn it on.

***

### shared

> **shared**: [`SharedByMeEntry`](/reference/api/interfaces/sharedbymeentry/)[]

The shares, newest first.
