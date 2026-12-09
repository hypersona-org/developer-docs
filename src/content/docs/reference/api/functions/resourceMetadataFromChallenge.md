---
editUrl: false
next: false
prev: false
title: "resourceMetadataFromChallenge"
---

> **resourceMetadataFromChallenge**(`response`): `string` \| `undefined`

Extracts `resource_metadata` from a `WWW-Authenticate: Bearer` challenge (RFC 9728), if present.

## Parameters

### response

`Pick`\<`Response`, `"headers"`\>

## Returns

`string` \| `undefined`
