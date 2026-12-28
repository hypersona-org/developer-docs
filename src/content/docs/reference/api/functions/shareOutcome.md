---
editUrl: false
next: false
prev: false
title: "shareOutcome"
---

> **shareOutcome**(`url`, `expected`): [`ShareOutcome`](/reference/api/interfaces/shareoutcome/) \| `undefined`

Reads the way back from the confirm page: `returnTo?outcome=sent|cancelled&state=…&iss=…`. Returns undefined for an
address that is no such way back, and throws a `TypeError` when `iss` is not `issuer` or `state` is not the one the app
sent, so a way back made up by another page is never taken for the person's answer. The way back says only the
outcome: who it went to and what was shared stay on Hypersona.

## Parameters

### url

`string`

### expected

#### issuer

`string`

#### state

`string` \| `null` \| `undefined`

## Returns

[`ShareOutcome`](/reference/api/interfaces/shareoutcome/) \| `undefined`
