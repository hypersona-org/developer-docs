---
title: "React to changes"
description: "Hear about every create, change, move and delete in the person's data as it happens, as a server-sent event stream or as signed webhooks, limited to what your grant may read."
mode: how-to
verified:
  commit: c90692f5fe8b580a115d9036ca3c574c2d29a3bd
  evidence: "Read in code and in the engineering server reference at this commit (Notifications). Ran in the server's tests: LwsNotificationsTest, LwsNotificationGrantTest, LwsWebhooksTest, LwsWebhookGrantTest, WebhookInboxesTest, ActivityFeedTest. The SDK's openSync subscription, follow, and webhook subscriptions ran in the SDK's tests (sync.test.ts, follow.test.ts, lws.test.ts), against a fixture. Not run against staging for this page. Move: read in code and ran in LwsNotificationsTest at server commit 41a39cb0be93b4ca9c64bcfd6c54e4c6e86f8e95. Live since app 8.7.0, which has that commit and was promoted to production on 28 Dec 2026 at 12:45 Brussels time (read in the promotion's run); not run against production. The SDK's event.container for a move was read in code in 0.17.1 (lws.js)."
---

When an agent ticks off a to-do, your app can show it a second later. Subscribe to a container or a document and Hypersona tells you about every create, change, move and delete in it: on a live stream for an app that is open, or as signed webhooks to your server. You only ever hear about what your grant lets you read.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the developer preview. These are LWS 1.0 notifications, with one subscription type of Hypersona's own for the stream.

## With the SDK

`openSync` from `@hypersona-org/sdk/sync` subscribes for you. It opens a stream on the container it keeps, reads what changed a moment after each event, and opens the stream again when it ends. `live` is true while the stream is open.

```js
import { openSync } from '@hypersona-org/sdk/sync'

const todos = openSync(createClient({ storage: connection.storage, auth: session }), todoShape, { container: 'To-dos' })
```

To follow a container or a document yourself, `client.lws.follow` subscribes, reads the stream, and opens it again whenever it ends. A subscription that is gone is made again. After a failure it waits a little longer each time. `onOpen` runs on every open: read what you show again there, since nothing missed in between is sent again. Stopping removes the subscription.

```js
const storage = await client.lws.storage(base, persona)
const stop = new AbortController()
client.lws.follow(storage.notifications, [containerUrl], event => {
  // event.type is ['Create'], ['Update'], ['Delete'] or ['Move']; event.object is the resource; event.id tells a repeat.
}, { signal: stop.signal, onOpen: () => reload() })
```

For webhooks to your server, `client.lws.subscribeWebhook(storage.webhooks, [containerUrl], 'https://app.example/hooks/hypersona')` subscribes, `client.lws.webhooks(storage.webhooks)` lists what your app holds, and `client.lws.unsubscribe(url)` removes one. The SDK does not verify a delivery's signature for you: see step 3b.

Use the steps below when you are not using the SDK.

## 1. Find the notification service

The storage description, `GET {base}/p/{personaId}/storage`, lists a `NotificationService`. Its `serviceEndpoint` is `{base}/p/{personaId}/notifications`, and its `subscriptionType` is `["EventStreamSubscription", "WebhookSubscription"]`.

## 2. Subscribe

`POST` to the endpoint with `Content-Type: application/ld+json; profile="https://www.w3.org/ns/lws/v1"`. Name the topics: resource addresses in this storage. A container covers itself and everything below it.

For a stream:

```json
{"type": "EventStreamSubscription", "topic": ["{base}/p/{personaId}/r/<container id>"]}
```

For webhooks, add your inbox, an `https` address on a public host:

```json
{"type": "WebhookSubscription", "topic": ["{base}/p/{personaId}/r/<container id>"], "inbox": "https://app.example/hooks/hypersona"}
```

The answer is `201` with the subscription's address in `Location` and `expires`. Without your own `expires`, a subscription lasts one day, and at most 30 days. Your app may hold 20 at a time, with up to 100 topics each.

## 3a. Read the stream

`GET` the subscription with `Accept: text/event-stream` and your `Authorization` header. In a browser, use `fetch`: `EventSource` cannot send the header. Each event's `data` is a notification:

```json
{"type": "Notification", "storage": "{base}/p/{personaId}/storage",
 "activity": {"id": "<activity id>", "type": ["Update"],
              "object": {"id": "{base}/p/{personaId}/r/<id>", "type": ["DataResource"]},
              "published": "2026-11-22T12:00:00Z"}}
```

The type is one of four:

| Type | What happened | Also in the activity |
| --- | --- | --- |
| `Create` | A document or container was added. | `target`: the container it is in |
| `Update` | It was changed. | Nothing |
| `Delete` | It was removed. | `origin`: the container it was in |
| `Move` | The person moved a document to another container. | `origin` and `target`: the container it left and the one it is in now |

A moved document keeps its address, content and `ETag`. You get one `Move` when you subscribed to the document or to either container, so when you follow one container, compare `target` with it to see whether the document came or went. In the SDK that is `event.container`. Only the person can move a document, on Hypersona's own pages.

A stream ends after an hour, so open it again. Nothing is replayed after a gap: check what you hold with `ETag` when you reconnect.

## 3b. Receive webhooks

Hypersona `POST`s the same notification to your inbox. Each request carries `Content-Digest` and an RFC 9421 HTTP message signature, labelled `lws`, with `keyid` `{base}/p/{personaId}/storage#webhook`. The public key is in the storage description. Verify the signature before you trust the body.

- Answer with any `2xx` to accept a delivery.
- Anything else, or no answer within 10 seconds, is retried after 10 seconds, doubling up to an hour, and tried up to 8 times in all.
- Delivery is at least once. Deduplicate on the activity `id`.
- After 50 failed deliveries in a row, the subscription is removed.

## What you hear

- A document only while your grant reads one of its kinds. When the person turns your app off or narrows its access, the next event is no longer sent, and waiting webhook deliveries are dropped.
- A container's own changes while your grant is live.
- Nothing from another persona.

## If it goes wrong

- **`422` on subscribe.** A topic is not in this storage, does not exist, is metadata, or your grant cannot read it. The answer does not say which. Or you already hold 20 subscriptions: remove one with `DELETE`.
- **`406` on the stream.** Only the client that subscribed can open it.
- **`429` with `Retry-After`.** Too many streams are open for this persona. Wait that long.

Agents get the same changes over MCP as `notifications/resources/updated`. See [Connect an agent over MCP](../../agents/mcp/).
