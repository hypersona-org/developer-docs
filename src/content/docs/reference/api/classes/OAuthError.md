---
editUrl: false
next: false
prev: false
title: "OAuthError"
---

An OAuth failure. `code` is the server's `error` value for token endpoint and authorization
callback errors (for example `invalid_grant`), or one of this SDK's own codes. Messages never
contain authorization codes, PKCE verifiers, state values or tokens.

## Extends

- `Error`

## Constructors

### Constructor

> **new OAuthError**(`code`, `message`, `status?`, `description?`): `OAuthError`

#### Parameters

##### code

[`OAuthErrorCode`](/reference/api/type-aliases/oautherrorcode/)

##### message

`string`

##### status?

`number`

##### description?

`string`

#### Returns

`OAuthError`

#### Overrides

`Error.constructor`

## Properties

### code

> `readonly` **code**: [`OAuthErrorCode`](/reference/api/type-aliases/oautherrorcode/)

***

### description?

> `readonly` `optional` **description?**: `string`

The server's own sentence on why it refused a connect or token request (`error_description`), such as which kind it
does not know. The message ends with it. It is for the person building the app, on one line and at most 300
characters. Undefined when the server gave none, or when the sentence repeated a private value of the request.

***

### status?

> `readonly` `optional` **status?**: `number`
