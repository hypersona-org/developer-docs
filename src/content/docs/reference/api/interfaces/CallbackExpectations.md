---
editUrl: false
next: false
prev: false
title: "CallbackExpectations"
---

## Properties

### issuer?

> `optional` **issuer?**: `string`

Issuer the response must come from (RFC 9207).

***

### issuerRequired?

> `optional` **issuerRequired?**: `boolean`

Fail when the response carries no `iss` (the server advertised support).

***

### onVerified?

> `optional` **onVerified?**: () => `void`

Called once `state` (and `iss`) have been verified, before `error` or `code` are looked at.

#### Returns

`void`
