---
editUrl: false
next: false
prev: false
title: "connectProblem"
---

> **connectProblem**(`error`, `where?`): [`ConnectProblem`](/reference/api/interfaces/connectproblem/)

Words for a failed Connect. A browser hides why a cross-origin request failed, so a server that did not answer this
page is read as the usual cause in development: the page's address is not a redirect URI of the app yet, and the
server sends no CORS header to it.

## Parameters

### error

`unknown`

### where?

#### page?

`string`

#### server?

`string`

## Returns

[`ConnectProblem`](/reference/api/interfaces/connectproblem/)
