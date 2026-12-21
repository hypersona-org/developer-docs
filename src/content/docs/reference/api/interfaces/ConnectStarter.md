---
editUrl: false
next: false
prev: false
title: "ConnectStarter"
---

What the button needs to start a connection. `OAuthSession` is one.

## Properties

### server?

> `readonly` `optional` **server?**: `string`

The Hypersona server it connects to. When set, a failed Connect links to where the app is registered there.

## Methods

### start()

> **start**(`options?`): `Promise`\<\{ `href`: `string`; \}\>

#### Parameters

##### options?

###### persona?

`"ask"`

#### Returns

`Promise`\<\{ `href`: `string`; \}\>
