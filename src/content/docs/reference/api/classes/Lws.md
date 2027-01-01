---
editUrl: false
next: false
prev: false
title: "Lws"
---

Public surface TypeDoc reads. This file is not a runtime entry.
It re-exports the package entry points in package.json and the typegen bin.

## Constructors

### Constructor

> **new Lws**(`fetchImpl?`): `Lws`

#### Parameters

##### fetchImpl?

\{(`input`, `init?`): `Promise`\<`Response`\>; (`input`, `init?`): `Promise`\<`Response`\>; \}

#### Returns

`Lws`

## Methods

### authors()

> **authors**(`iri`): `Promise`\<[`Authors`](/reference/api/interfaces/authors/)\>

Who created the resource and who changed it last, from the server-managed links of a `HEAD`. `person` is the person's
identifier, or that of the persona the write was made in; `app` is the client id of the app or agent that wrote, absent
when the person wrote with no app. The storage's owner also gets the grant that app's token used. A resource the
server knows no writer for (written by the server itself, or before it kept writers) has neither.

#### Parameters

##### iri

`string`

#### Returns

`Promise`\<[`Authors`](/reference/api/interfaces/authors/)\>

***

### changed()

> **changed**(`page`): `Promise`\<`boolean`\>

#### Parameters

##### page

[`ListingPage`](/reference/api/interfaces/listingpage/)

#### Returns

`Promise`\<`boolean`\>

***

### claimHome()

> **claimHome**(`endpoint`, `shape`): `Promise`\<`string` \| `undefined`\>

The home folder of `shape`, made now when it has none: `container`, a folder the app used before, becomes the home,
or else the server makes one, titled `title` or after the shape's name. A shape that has a home keeps it.
Needs CREATE on the shape. Undefined when the grant does not allow it or the server keeps no homes.

#### Parameters

##### endpoint

`string`

##### shape

`string`

#### Returns

`Promise`\<`string` \| `undefined`\>

***

### create()

> **create**(`container`, `body`, `contentType`, `conformsTo?`, `options?`): `Promise`\<\{ `etag`: `string`; `iri`: `string`; \}\>

Stores `body` in `container`. With `idempotencyKey`, sending the same create again (after a lost answer) gives the
resource the first one stored, not a second one.

#### Parameters

##### container

`string`

##### body

`string`

##### contentType

`string`

##### conformsTo?

`string`[]

##### options?

[`CreateOptions`](/reference/api/interfaces/createoptions/)

#### Returns

`Promise`\<\{ `etag`: `string`; `iri`: `string`; \}\>

***

### createContainer()

> **createContainer**(`parent`, `options?`): `Promise`\<`string`\>

Creates a container in `parent`. With `idempotencyKey`, sending the same create again (after a lost answer) gives
the container the first one made, not a second one.

#### Parameters

##### parent

`string`

##### options?

[`CreateOptions`](/reference/api/interfaces/createoptions/)

#### Returns

`Promise`\<`string`\>

***

### describedBy()

> **describedBy**(`iri`): `Promise`\<`string`\>

#### Parameters

##### iri

`string`

#### Returns

`Promise`\<`string`\>

***

### follow()

> **follow**(`endpoint`, `topic`, `onEvent`, `options?`): `Promise`\<`void`\>

Follows what happens in `topic` until `signal` aborts: subscribes, reads the stream, and opens it again whenever it
ends, as it does after an hour. A subscription that is gone or ended is made again. After a failure it waits, twice
as long each time in a row, up to `retryMax`. Resolves once aborted, after removing its subscription. Rejects with
`LwsError` when the server refuses the subscription itself (`422`: a topic it will not cover, or too many held), and
with the error `onEvent` throws; either way it removes the subscription it made first.

#### Parameters

##### endpoint

`string`

##### topic

`string`[]

##### onEvent

(`event`) => `void`

##### options?

[`FollowOptions`](/reference/api/interfaces/followoptions/)

#### Returns

`Promise`\<`void`\>

***

### head()

> **head**(`iri`): `Promise`\<\{ `describedBy`: `string`; `holds`: `string`[]; `homeOf`: `string`[]; \}\>

The resource's metadata and, for a container, the shapes it is the home folder of: the server-managed
`Link: rel="https://hypersona.org/ns#homeOf"`, and the shapes its documents declare at any depth,
`rel="https://hypersona.org/ns#holds"`. A plain collection is the home of none.

#### Parameters

##### iri

`string`

#### Returns

`Promise`\<\{ `describedBy`: `string`; `holds`: `string`[]; `homeOf`: `string`[]; \}\>

***

### home()

> **home**(`endpoint`, `shape`): `Promise`\<`string` \| `undefined`\>

The home folder of `shape`: the container where the server and every app keep its documents by default.
Undefined when the shape has none yet, when the grant does not give READ on it, or when the server keeps none.

#### Parameters

##### endpoint

`string`

##### shape

`string`

#### Returns

`Promise`\<`string` \| `undefined`\>

***

### list()

> **list**(`container`): `Promise`\<[`ListingPage`](/reference/api/interfaces/listingpage/)[]\>

#### Parameters

##### container

`string`

#### Returns

`Promise`\<[`ListingPage`](/reference/api/interfaces/listingpage/)[]\>

***

### listen()

> **listen**(`subscription`, `onEvent`, `options?`): `Promise`\<`void`\>

Reads a subscription's events as they happen. Resolves when the server ends the stream (it does after an hour) or
`signal` aborts it, and rejects with `LwsError` when the server refuses it. Nothing missed while no stream was open
is sent again: read what you hold again after opening.

#### Parameters

##### subscription

`string`

##### onEvent

(`event`) => `void`

##### options?

[`ListenOptions`](/reference/api/interfaces/listenoptions/)

#### Returns

`Promise`\<`void`\>

***

### read()

> **read**(`iri`, `accept?`): `Promise`\<[`Fetched`](/reference/api/interfaces/fetched/)\>

Reads a resource. `accept` asks for a media type, such as `text/turtle` for an RDF document.

#### Parameters

##### iri

`string`

##### accept?

`string`

#### Returns

`Promise`\<[`Fetched`](/reference/api/interfaces/fetched/)\>

***

### readIfChanged()

> **readIfChanged**(`iri`, `etag`, `accept?`): `Promise`\<[`Fetched`](/reference/api/interfaces/fetched/) \| `"unchanged"`\>

#### Parameters

##### iri

`string`

##### etag

`string`

##### accept?

`string`

#### Returns

`Promise`\<[`Fetched`](/reference/api/interfaces/fetched/) \| `"unchanged"`\>

***

### remove()

> **remove**(`iri`, `ifMatch`): `Promise`\<`void`\>

#### Parameters

##### iri

`string`

##### ifMatch

`string`

#### Returns

`Promise`\<`void`\>

***

### replace()

> **replace**(`iri`, `body`, `contentType`, `ifMatch`, `conformsTo?`): `Promise`\<`string`\>

Replaces the content. `conformsTo` names the shape version the content was written for: when the resource
declares an older version of the same shape at the same major version, the server moves the declaration to it in
the same write and checks the content against it. It declares nothing on a resource of another kind. LWS lets a
`PUT` change content only, unless the request asks for its links with `Prefer: set-linkset`, so it does.

#### Parameters

##### iri

`string`

##### body

`string`

##### contentType

`string`

##### ifMatch

`string`

##### conformsTo?

`string`[]

#### Returns

`Promise`\<`string`\>

***

### search()

> **search**(`endpoint`, `filter`): `Promise`\<[`ListingPage`](/reference/api/interfaces/listingpage/)[]\>

Runs a type search and follows its pages. The groups under a key are ANDed; a group given as an array matches a
resource that has any of its terms, so `{ conformsTo: [[a, b]] }` finds what conforms to `a` or to `b`.

#### Parameters

##### endpoint

`string`

##### filter

`Record`\<`string`, (`string` \| `string`[])[]\>

#### Returns

`Promise`\<[`ListingPage`](/reference/api/interfaces/listingpage/)[]\>

***

### searchDocuments()

> **searchDocuments**(`endpoint`, `filter`, `options?`): `Promise`\<[`Member`](/reference/api/interfaces/member/)[]\>

Runs a type search that brings the documents along: one request for a page of them, not one for each. A document can
be missing, when it is large, when the page is full, or when the server does not send documents at all: read that
one by its address. While the server is too busy (429) it waits as long as the server asks, a few times. When it
stays busy, or an answer is cut off, as the server does when a slow connection takes too long over it, the pages
from there on come without documents.

#### Parameters

##### endpoint

`string`

##### filter

`Record`\<`string`, (`string` \| `string`[])[]\>

##### options?

`DocumentSearch`

#### Returns

`Promise`\<[`Member`](/reference/api/interfaces/member/)[]\>

***

### storage()

> **storage**(`base`, `persona`): `Promise`\<[`Storage`](/reference/api/interfaces/storage/)\>

#### Parameters

##### base

`string`

##### persona

`string`

#### Returns

`Promise`\<[`Storage`](/reference/api/interfaces/storage/)\>

***

### subscribe()

> **subscribe**(`endpoint`, `topic`, `options?`): `Promise`\<[`Subscription`](/reference/api/interfaces/subscription/)\>

Subscribes to what happens in `topic`: containers cover everything below them. Read the events with `listen`.

#### Parameters

##### endpoint

`string`

##### topic

`string`[]

##### options?

###### expires?

`string`

#### Returns

`Promise`\<[`Subscription`](/reference/api/interfaces/subscription/)\>

***

### subscribeWebhook()

> **subscribeWebhook**(`endpoint`, `topic`, `inbox`, `options?`): `Promise`\<[`WebhookSubscription`](/reference/api/interfaces/webhooksubscription/)\>

Asks Hypersona to post what happens in `topic` to `inbox`, an `https` address on a public host. Each delivery is
signed (RFC 9421, label `lws`) with the key in the storage description: verify it before trusting the body.

#### Parameters

##### endpoint

`string`

##### topic

`string`[]

##### inbox

`string`

##### options?

###### expires?

`string`

#### Returns

`Promise`\<[`WebhookSubscription`](/reference/api/interfaces/webhooksubscription/)\>

***

### subscriptions()

> **subscriptions**(`endpoint`): `Promise`\<[`Subscription`](/reference/api/interfaces/subscription/)[]\>

The event stream subscriptions this client holds at the notification service, made on any device, with when each
ends. A subscription removed while this reads is left out.

#### Parameters

##### endpoint

`string`

#### Returns

`Promise`\<[`Subscription`](/reference/api/interfaces/subscription/)[]\>

***

### subscriptionUrls()

> **subscriptionUrls**(`endpoint`): `Promise`\<`string`[]\>

The addresses alone of what `subscriptions` lists, in one request instead of one more for each.

#### Parameters

##### endpoint

`string`

#### Returns

`Promise`\<`string`[]\>

***

### unsubscribe()

> **unsubscribe**(`subscription`): `Promise`\<`void`\>

Removes a subscription and ends its open streams.

#### Parameters

##### subscription

`string`

#### Returns

`Promise`\<`void`\>

***

### webhooks()

> **webhooks**(`endpoint`): `Promise`\<[`WebhookSubscription`](/reference/api/interfaces/webhooksubscription/)[]\>

The webhook subscriptions this client holds at the notification service. Remove one with `unsubscribe`.

#### Parameters

##### endpoint

`string`

#### Returns

`Promise`\<[`WebhookSubscription`](/reference/api/interfaces/webhooksubscription/)[]\>
