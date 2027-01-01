---
editUrl: false
next: false
prev: false
title: "LwsError"
---

Public surface TypeDoc reads. This file is not a runtime entry.
It re-exports the package entry points in package.json and the typegen bin.

## Extends

- `Error`

## Constructors

### Constructor

> **new LwsError**(`problem`): `LwsError`

#### Parameters

##### problem

[`Problem`](/reference/api/interfaces/problem/)

#### Returns

`LwsError`

#### Overrides

`Error.constructor`

## Properties

### problem

> `readonly` **problem**: [`Problem`](/reference/api/interfaces/problem/)

## Accessors

### code

#### Get Signature

> **get** **code**(): [`ProblemCode`](/reference/api/type-aliases/problemcode/) \| `undefined`

The code, when the server named one: a denial code, or another documented code such as `quota_exceeded`. A
cross-origin page cannot read `WWW-Authenticate`, so there a 404 with a code reads as a plain 404: treat it as
"not there, or not yours to see".

##### Returns

[`ProblemCode`](/reference/api/type-aliases/problemcode/) \| `undefined`

***

### status

#### Get Signature

> **get** **status**(): `number`

##### Returns

`number`
