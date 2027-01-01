---
editUrl: false
next: false
prev: false
title: "HypersonaConnectElement"
---

The `<hypersona-connect>` element. `document.querySelector('hypersona-connect')` has this type once this module is imported.

## Extends

- `HTMLElement`
- [`ConnectOptions`](/reference/api/interfaces/connectoptions/)

## Properties

### disabled

> **disabled**: `boolean`

***

### loading

> **loading**: `boolean`

True while the connection starts. The button is disabled and `aria-busy`.

***

### navigate?

> `optional` **navigate?**: (`href`) => `void`

Sends the person to the authorization address. Default: `window.location.assign(href)`.

#### Parameters

##### href

`string`

#### Returns

`void`

#### Inherited from

[`ConnectOptions`](/reference/api/interfaces/connectoptions/).[`navigate`](/reference/api/interfaces/connectoptions/#navigate)

***

### persona

> **persona**: `"ask"` \| `undefined`

`ask` makes the press ask which persona (`start({ persona: 'ask' })`), for a switch persona button.

#### Overrides

[`ConnectOptions`](/reference/api/interfaces/connectoptions/).[`persona`](/reference/api/interfaces/connectoptions/#persona)

***

### session?

> `optional` **session?**: [`ConnectStarter`](/reference/api/interfaces/connectstarter/)

Starts the connection. Without it, pressing the button only fires `hypersona-connect`.

#### Inherited from

[`ConnectOptions`](/reference/api/interfaces/connectoptions/).[`session`](/reference/api/interfaces/connectoptions/#session)

***

### variant

> **variant**: [`ConnectVariant`](/reference/api/type-aliases/connectvariant/)
