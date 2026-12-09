---
editUrl: false
next: false
prev: false
title: "attachConnect"
---

> **attachConnect**(`button`, `options?`): () => `void`

Gives a plain `<button>` the Connect behaviour: on press it fires `hypersona-connect`, and unless that is cancelled,
disables itself, sets `aria-busy`, calls `session.start()` and sends the person to the address it returns. On failure
it is enabled again and fires `hypersona-connect-error`. Returns a function that removes the behaviour.

## Parameters

### button

`HTMLButtonElement`

### options?

[`ConnectOptions`](/reference/api/interfaces/connectoptions/) = `{}`

## Returns

() => `void`
