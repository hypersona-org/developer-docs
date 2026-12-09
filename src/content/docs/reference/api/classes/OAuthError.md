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

> **new OAuthError**(`code`, `message`, `status?`): `OAuthError`

#### Parameters

##### code

[`OAuthErrorCode`](/reference/api/type-aliases/oautherrorcode/)

##### message

`string`

##### status?

`number`

#### Returns

`OAuthError`

#### Overrides

`Error.constructor`

## Properties

### code

> `readonly` **code**: [`OAuthErrorCode`](/reference/api/type-aliases/oautherrorcode/)

***

### status?

> `readonly` `optional` **status?**: `number`
