---
editUrl: false
next: false
prev: false
title: "discover"
---

> **discover**(`options`): `Promise`\<[`Discovery`](/reference/api/interfaces/discovery/)\>

Finds the protected-resource metadata, then the issuer's metadata it names. Sends no
credentials. Any failure is a `discovery_failed` OAuthError.

## Parameters

### options

[`DiscoverOptions`](/reference/api/interfaces/discoveroptions/)

## Returns

`Promise`\<[`Discovery`](/reference/api/interfaces/discovery/)\>
