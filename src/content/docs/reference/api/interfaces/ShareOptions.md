---
editUrl: false
next: false
prev: false
title: "ShareOptions"
---

## Properties

### change?

> `optional` **change?**: `boolean`

Suggests that they may change what they see; the person decides on the confirm page, which may offer looking only
(then everything is shared to look at). Adding and removing only the person switches on.

***

### domain?

> `optional` **domain?**: `string`

The domain in handles, when it is not the server's host without `app.` (see `findHandle`).

***

### returnTo

> **returnTo**: `string`

Where the person comes back to after Share or Cancel: one of the app's registered redirect addresses, spelled exactly so.

***

### state

> **state**: `string`

The app's own value, 1 to 500 characters, given back on the way back. Required: `shareOutcome` takes no way back
without it, so a link someone made up is never taken for the person's answer. Use a new random value per share.

***

### things

> **things**: [`ShareThing`](/reference/api/type-aliases/sharething/)[]

What to share, 1 to 20 things. The app may name only what its own grant reads; anything else refuses the whole ask.

***

### to?

> `optional` **to?**: `string`

Who to share with: a handle (`@noor`, `noor@hypersona.org`) or the subject `findHandle` gave. Leave it out to let
the person type it on the confirm page. Never an email address: Hypersona writes to nobody an app picks.
