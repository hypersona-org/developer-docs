---
editUrl: false
next: false
prev: false
title: "shareRequest"
---

> **shareRequest**(`storage`, `root`, `options`): `Record`\<`string`, `unknown`\>

Builds the LWS `AccessRequest` an app posts to ask its person to share `things`. Exported for apps and
tests that post it themselves; `client.share` posts it.

## Parameters

### storage

`string`

### root

`string`

### options

[`ShareOptions`](/reference/api/interfaces/shareoptions/)

## Returns

`Record`\<`string`, `unknown`\>
