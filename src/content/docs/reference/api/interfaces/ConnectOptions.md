---
editUrl: false
next: false
prev: false
title: "ConnectOptions"
---

## Extended by

- [`HypersonaConnectElement`](/reference/api/interfaces/hypersonaconnectelement/)

## Properties

### navigate?

> `optional` **navigate?**: (`href`) => `void`

Sends the person to the authorization address. Default: `window.location.assign(href)`.

#### Parameters

##### href

`string`

#### Returns

`void`

***

### persona?

> `optional` **persona?**: `"ask"`

`ask` makes the press ask which persona (`start({ persona: 'ask' })`), for a switch persona button.

***

### session?

> `optional` **session?**: [`ConnectStarter`](/reference/api/interfaces/connectstarter/)

Starts the connection. Without it, pressing the button only fires `hypersona-connect`.
