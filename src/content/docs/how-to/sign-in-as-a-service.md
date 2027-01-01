---
title: "Work while the person is away"
description: "Let your app's server read and write a person's data on its own, with its own key, after the person allowed it once."
mode: how-to
verified:
  commit: 8b74a874914ee4c9683594470e99f2e4e9526050
  evidence: "Ran on 27 Dec 2026 against a local server at version 8.5.0 with person subjects on, in Chromium, with the SDK built from hypersona-org/sdk pull request 88: every code block on this page as printed, with only the service address and the port changed; connecting with the switch on; the job creating and listing to-dos; stopping on the app page (held token 401, next exchange invalid_grant) and switching on again; the job for 130 people, which waited at the token limit and skipped only the one bad address; and each code in the refusal table. An access that reached its end date, and a key replacement with its five-minute wait, were read in code (TokenExchange, RemoteServiceKeys), not run. Not run against staging or production, beyond reading the production metadata. 31 Dec 2026, SDK 0.19.0: the sentence after invalid_authorization_details (OAuthError.description) ran with the published package against a stand-in server that gives the two sentences; that the server gives them was read in code at v8.8.0. 1 Jan 2027, SDK 0.20.0: the sample asks for todo@1#Todo, as the Connect guide does, in place of todoShape.iri, which now names 1.6.0; read in code (kindOf and the grant rules). The review of that change ran the whole sample with SDK 0.20.0 against a local server built from the main branch of 31 Dec 2026."
---

Your server can work on a person's data while they are away: write a digest each morning, or bring in new events each night. The person allows it once, on the screen where they connect your app. From then on your server signs in with its own key, sees only what they allowed, and stops the moment they say so.

This takes a server. An app that runs only in the browser has nowhere to keep the key. To see it all work once before you build your own, follow [Build a calendar that updates while the person is away](../../learn/club-calendar/).

## Before you start

- A server at a public `https` address, with Node 22.12 or later and a place for secrets. The steps use a made-up app, Morning digest, at `https://digest.example`.
- The SDK: `npm install @hypersona-org/sdk`, version 0.19.0 or later.
- An account on `https://app.hypersona.org`, to register the app with.

## 1. Make a key

Run this once, and put the line that starts with `private` in your server's secret store as `SERVICE_KEY`. Never commit or log it.

```js
// make-key.mjs
const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])
const { kty, crv, x, y } = await crypto.subtle.exportKey('jwk', pair.publicKey)
console.log('public ', JSON.stringify({ kty, crv, x, y }))
console.log('private', JSON.stringify(await crypto.subtle.exportKey('jwk', pair.privateKey)))
```

## 2. Publish the public key in your client ID document

Your app serves its own [client ID document](../../apps/register/#2-register-the-app). Add two things to it: `id`, which is the document's own address, and `authentication`, which lists the public key from step 1.

```json
{
  "@context": ["https://www.w3.org/ns/cid/v1"],
  "id": "https://digest.example/client.json",
  "client_id": "https://digest.example/client.json",
  "client_name": "Morning digest",
  "redirect_uris": ["https://digest.example/callback"],
  "token_endpoint_auth_method": "none",
  "authentication": [{
    "id": "https://digest.example/client.json#key-1",
    "type": "JsonWebKey",
    "controller": "https://digest.example/client.json",
    "publicKeyJwk": { "kty": "EC", "crv": "P-256", "x": "<x>", "y": "<y>" }
  }]
}
```

Then [register the app](../../apps/register/) with **I host my own document**. A document that Hypersona hosts for you cannot list a key.

## 3. Ask the person, and keep their storage address

Pass `whileAway: true` next to `access`. The connect screen then has a step that asks "Let Morning digest work while you're away?", with a switch the person can turn off.

Start and finish the connection on your server, because that is how it learns which storage it may work on. **Never take a storage address from the browser.** Anyone could send the address of someone else who uses your app, and your server would work on that person's data.

```js
// server.mjs
import { createServer } from 'node:http'
import { randomUUID } from 'node:crypto'
import { OAuthSession } from '@hypersona-org/sdk/oauth'
import { saveStorage } from './people.mjs' // your database

const visitors = new Map() // one store for each visitor; use your own session store in production

function sessionFor(visitor) {
  if (!visitors.has(visitor)) visitors.set(visitor, new Map())
  const kept = visitors.get(visitor)
  return new OAuthSession({
    issuer: 'https://app.hypersona.org',
    clientId: 'https://digest.example/client.json',
    redirectUri: 'https://digest.example/callback',
    access: { datatypes: ['https://shapehub.org/hypersona/todo@1#Todo'], actions: ['read', 'create'], purpose: 'Write your digest each morning' },
    whileAway: true,
    store: {
      getItem: key => kept.get(key) ?? null,
      setItem: (key, value) => { kept.set(key, value) },
      removeItem: key => { kept.delete(key) },
    },
  })
}

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'https://digest.example')
    if (url.pathname === '/connect') {
      const visitor = randomUUID()
      const { href } = await sessionFor(visitor).start()
      response.writeHead(303, { Location: href, 'Set-Cookie': `visitor=${visitor}; HttpOnly; Secure; SameSite=Lax; Path=/` })
      return response.end()
    }
    const visitor = /(?:^|; )visitor=([\w-]+)/.exec(request.headers.cookie ?? '')?.[1]
    if (url.pathname === '/callback' && visitors.has(visitor)) {
      const session = sessionFor(visitor)
      await session.complete(url.href) // refuses an answer this visitor did not ask for
      const { storage } = session.connection()
      visitors.delete(visitor) // their tokens: your job signs in with its own key instead
      await saveStorage(storage)
      return response.end('Connected. Your first digest comes tomorrow morning.')
    }
    response.writeHead(404).end()
  } catch (error) {
    console.error('connect failed', error.code ?? error.name, error.description ?? '')
    response.writeHead(400).end('Morning digest is not connected yet. Try again.')
  }
}).listen(8080)
```

`storage` looks like `https://app.hypersona.org/p/<persona id>/storage`. Keep one for each connection: a person who connects two personas gives you two.

If your log says `connect failed invalid_authorization_details`, the sentence after it says which of two things is wrong:

- **A kind Hypersona does not know.** The sentence names it. Look for a typing mistake or a version that does not exist in `access`.
- **No usable key in your document.** Check step 2, and open the document from outside your network.

## 4. Do the work

Run this from your scheduler. No person is signed in, and there is no token to store: the session signs a one-minute token with your key, exchanges it for a token that lasts five minutes, and does that again when it needs to.

```js
// job.mjs
import { ServiceSession, createClient } from '@hypersona-org/sdk'
import { todoShape } from '@hypersona-org/sdk/todo'
import { allStorages } from './people.mjs' // your database

async function writeDigest(storage) {
  const session = new ServiceSession({
    issuer: 'https://app.hypersona.org',
    clientId: 'https://digest.example/client.json',
    storage,
    key: JSON.parse(process.env.SERVICE_KEY),
    keyId: 'key-1', // the part after # in your document
  })
  const todos = await createClient({ storage, auth: session }).shape(todoShape)
  await todos.create({ name: 'Read your morning digest', actionStatus: 'PotentialActionStatus', dateCreated: new Date().toISOString() })
}

for (const storage of await allStorages()) {
  for (let tries = 1; tries <= 3; tries++) {
    try {
      await writeDigest(storage)
      break
    } catch (error) {
      if (error.status === 429 && tries < 3) {
        await new Promise(done => setTimeout(done, 60_000)) // too many requests: wait a minute, then the same person again
        continue
      }
      console.error('skipped one person', error.code ?? error.name, error.status ?? '') // and go on with the next
      break
    }
  }
}
```

Hypersona gives one network address [60 tokens a minute](../../reference/limits/#request-rates), and each person takes one. That is why the job waits on HTTP 429. Whatever goes wrong for one person, the others still get their digest.

The person finds the new to-do in their apps. In Activity it stands under your app's name, marked "While you were away".

## When a person stops it

A person can turn **Works while you're away** off on your app's page in Apps & assistants, and keep using your app. It counts at once: a token your job still holds is refused with HTTP 401, and the next exchange is `invalid_grant`. Connecting again does not turn it back on. Only the person can, with the same switch.

`invalid_grant` also comes when they disconnect your app or when the end date of their access has passed. So skip that person and carry on, and tell them the next time they open your app.

Leave `whileAway` out when you connect someone who said no. With it, they are asked again each time, with the switch on. Pass it again only when they choose the feature in your app.

## If it is refused

| What the error says | Why, and what to do |
| --- | --- |
| `invalid_grant` for one person | They did not allow it, stopped it, disconnected your app, or their access ended. |
| `invalid_grant` for everyone | The key does not match. Compare `keyId` and the public key with your document, and open the document from outside your network. |
| `invalid_request` | The signed token is wrong. Most often your server's clock is off by more than a minute. |
| `invalid_target` | The storage address is not one on Hypersona. |
| `status` 429 | Too many token requests from your network address. Wait a minute, then try the same person again. |

To replace a key, add the new one to `authentication` as `key-2`, wait five minutes, switch your job to it, and then remove `key-1`. Hypersona keeps a copy of your keys for at most five minutes, so a key you remove stops working within that time.

Not using the SDK? [A service signs in for itself](../../reference/oauth/#a-service-signs-in-for-itself) has the requests to send.
