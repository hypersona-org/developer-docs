---
title: "Build a calendar that updates while the person is away"
description: "Build a small server that signs in to Hypersona with its own key, asks the person once, and keeps a club's events up to date in their calendar after they close the page."
mode: tutorial
verified:
  commit: 0e36a883
  evidence: "Ran on 28 Dec 2026 against a local server at v8.7.1 (0e36a883), the version after the one in production, with person subjects on and ShapeHub's own address set, in Chromium, with @hypersona-org/sdk 0.17.1 and Node 22.23.5 (the server also started and updated on 22.12.0): the files as printed here, with only the service address changed; registering with an own document, connecting, the first update, a changed event with the page closed, the switch off (invalid_token 401, then invalid_grant 400) and on again. The output is copied from that run. hypersona add ran against the hosted service. A made-up https address with an own certificate stood in for the tunnel: cloudflared was not run, and its command was read in Cloudflare's documentation. Connecting was not run against the hosted service. The review of this page followed it again on v8.7.0 and found invalid_client for an address without an app. After that review an event without a place, an address that can't be read and two updates at once were repaired: the last two ran without a Hypersona behind them, the first in the review on v8.7.0. The five minutes a key is kept were read in code for the page on working while the person is away. The table on Calendar Feeds was read in hypersona-org/calendar-feeds at 8bf45a0. 31 Dec 2026, SDK 0.19.0: the sentence after invalid_authorization_details ran with the published package against a stand-in server that gives the two sentences; that the server gives them was read in code at v8.8.0. The rest was not run again. 2 Jan 2027: hypersona add calendar Event ran again with SDK 0.22.0 against shapehub.org, which now gives 1.3.0; it adds two optional fields that this page does not use. The rest was not run again."
---

In about twenty minutes you build Club Calendar: a small server that puts a garden club's events in a person's Hypersona, and keeps them up to date. The person connects once and closes the page. From then on your server signs in with its own key, and you will see it work, see the person stop it, and see it start again.

The finished version of this idea is [Calendar Feeds](https://github.com/hypersona-org/calendar-feeds), an open-source app that follows real calendars. The last part shows where its code goes further than yours.

## Before you start

- Node 22.12 or later.
- [`cloudflared`](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/), Cloudflare's tunnel program. It gives the server on your machine a public `https` address for as long as it runs. You need no Cloudflare account.
- An account on `https://app.hypersona.org`. Signing in makes one.

## 1. Set up the project

```shell
mkdir club-calendar && cd club-calendar
npm init -y
npm pkg set type=module
npm install @hypersona-org/sdk ical.js
npx hypersona add calendar Event
```

The last command fetches the shared kind for events from ShapeHub, so your events are the same kind that other calendar apps read:

```text
✓ Added calendar ^1.3.0  1.9s
  resolved to 1.3.0, 1 kind added
  + Event  src/kinds/Event.ts
  + hypersona.json
  + hypersona.lock.json  commit it
```

Now make the club's calendar. Save this as `club.ics`:

```text
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Example//Garden club//EN
BEGIN:VEVENT
UID:seed-swap@garden-club.example
DTSTAMP:20270101T090000Z
SUMMARY:Seed swap
DTSTART:20270306T130000Z
DTEND:20270306T150000Z
LOCATION:Village hall
END:VEVENT
BEGIN:VEVENT
UID:pruning@garden-club.example
DTSTAMP:20270101T090000Z
SUMMARY:Pruning workshop
DTSTART:20270320T090000Z
DTEND:20270320T110000Z
LOCATION:Community orchard
END:VEVENT
END:VCALENDAR
```

## 2. Make a key

A server that works alone has to prove who it is, because nobody is there to sign in. It does that with a private key. Save this as `make-key.js`:

```js
import { existsSync, writeFileSync } from 'node:fs'

if (existsSync('.env')) throw new Error('.env is there already')
const { privateKey } = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])
const key = await crypto.subtle.exportKey('jwk', privateKey)
writeFileSync('.env', `APP_URL=https://<your address>\nSERVICE_KEY='${JSON.stringify(key)}'\n`, { mode: 0o600 })
console.log('Wrote .env')
```

Run it once:

```shell
node make-key.js
```

It writes the key to `.env`. Never commit or share that file: whoever has the key can sign in as your app.

## 3. Get a public address

Hypersona reads who your app is, and its public key, from your app's own address, so it must be able to reach your server. In a second terminal, start a tunnel and leave it running:

```shell
cloudflared tunnel --url http://localhost:8787
```

It prints an address that ends in `trycloudflare.com`. Open `.env` and put that address in `APP_URL`, without a slash at the end. The address changes when you start the tunnel again, so keep it running until you are done.

## 4. Tell Hypersona who you are and what you ask

Save this as `hypersona.js`:

```js
import { OAuthSession, ServiceSession } from '@hypersona-org/sdk/oauth'

const issuer = 'https://app.hypersona.org'
const app = process.env.APP_URL
const key = JSON.parse(process.env.SERVICE_KEY)
const clientId = `${app}/client.json`

// Who this app is. Only the public half of the key goes in: never `d`.
export const clientDocument = {
  '@context': ['https://www.w3.org/ns/cid/v1'],
  id: clientId,
  client_id: clientId,
  client_name: 'Club Calendar',
  redirect_uris: [`${app}/callback`],
  token_endpoint_auth_method: 'none',
  authentication: [{
    id: `${clientId}#key-1`,
    type: 'JsonWebKey',
    controller: clientId,
    publicKeyJwk: { kty: key.kty, crv: key.crv, x: key.x, y: key.y },
  }],
}

// The person's visit: they are here, and approve what the app may do.
export function visit(kept) {
  return new OAuthSession({
    issuer,
    clientId,
    redirectUri: `${app}/callback`,
    access: {
      datatypes: ['https://shapehub.org/hypersona/calendar@1#Event'],
      actions: ['read', 'create', 'modify'],
      purpose: 'Keep the events of your club up to date',
    },
    whileAway: true,
    store: {
      getItem: name => kept.get(name) ?? null,
      setItem: (name, value) => { kept.set(name, value) },
      removeItem: name => { kept.delete(name) },
    },
  })
}

// The app on its own: nobody is here, and it signs in with its key.
export function service(storage) {
  return new ServiceSession({ issuer, clientId, storage, key, keyId: 'key-1' })
}
```

There are two ways in, and the difference is the heart of this tutorial. `visit` is for the one moment the person is there: `whileAway: true` makes Hypersona ask them whether your app may work without them. `service` is for all the time after: it signs in with the key from `.env`, and Hypersona checks it against the public half in `clientDocument`.

## 5. Write the update

Save this as `update.js`:

```js
import { readFile } from 'node:fs/promises'
import { createClient } from '@hypersona-org/sdk'
import ICAL from 'ical.js'
import { service } from './hypersona.js'
import { eventShape } from './src/kinds/Event.ts'

const sessions = new Map() // one for each storage, so a token is used until it ends
const busy = new Set() // the storages that are being updated now

async function readClubCalendar() {
  const calendar = new ICAL.Component(ICAL.parse(await readFile('club.ics', 'utf8')))
  return calendar.getAllSubcomponents('vevent').map((part) => {
    const event = new ICAL.Event(part)
    return {
      uid: event.uid,
      summary: event.summary,
      start: event.startDate.toJSDate().toISOString(),
      end: event.endDate.toJSDate().toISOString(),
      location: event.location ?? undefined, // null when the event has none
    }
  })
}

const same = (a, b) => a.summary === b.summary && a.location === b.location
  && Date.parse(a.start) === Date.parse(b.start) && Date.parse(a.end) === Date.parse(b.end)

export async function update(storage) {
  if (busy.has(storage)) return // two at once would add the same event twice
  busy.add(storage)
  if (!sessions.has(storage)) sessions.set(storage, service(storage))
  try {
    const events = await createClient({ storage, auth: sessions.get(storage) }).shape(eventShape)
    const kept = new Map((await events.list()).map(entity => [entity.data.uid, entity]))
    let added = 0
    let changed = 0
    for (const event of await readClubCalendar()) {
      const entity = kept.get(event.uid)
      if (!entity) {
        await events.create(event)
        added++
      } else if (!same(entity.data, event)) {
        await events.update(entity, { ...entity.data, ...event })
        changed++
      }
    }
    console.log(new Date().toLocaleTimeString(), `${added} added, ${changed} changed`)
  } catch (error) {
    sessions.delete(storage) // sign in again next time
    console.log(new Date().toLocaleTimeString(), 'not updated:', error.code ?? error.name, error.status ?? '')
  } finally {
    busy.delete(storage)
  }
}
```

The update compares the club's calendar with what the person has, and writes only the difference. So it can run as often as you like, and be broken off halfway, without adding an event twice.

## 6. Serve the page and start the clock

Save this as `server.js`:

```js
import { randomUUID } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { clientDocument, visit } from './hypersona.js'
import { update } from './update.js'

const storages = new Set(existsSync('storages.json') ? JSON.parse(readFileSync('storages.json', 'utf8')) : [])
const visitors = new Map() // what the SDK keeps for each person between /connect and /callback

createServer(async (request, response) => {
  try {
    const { pathname, href } = new URL(request.url, process.env.APP_URL)
    if (pathname === '/client.json') {
      response.writeHead(200, { 'Content-Type': 'application/json' })
      return response.end(JSON.stringify(clientDocument))
    }
    if (pathname === '/') {
      response.writeHead(200, { 'Content-Type': 'text/html' })
      return response.end('<h1>Club Calendar</h1><a href="connect">Connect with Hypersona</a>')
    }
    if (pathname === '/connect') {
      const visitor = randomUUID()
      visitors.set(visitor, new Map())
      const { href: hypersona } = await visit(visitors.get(visitor)).start()
      response.writeHead(303, { 'Location': hypersona, 'Set-Cookie': `visitor=${visitor}; HttpOnly; Secure; SameSite=Lax; Path=/` })
      return response.end()
    }
    const visitor = /(?:^|; )visitor=([\w-]+)/.exec(request.headers.cookie ?? '')?.[1]
    if (pathname === '/callback' && visitors.has(visitor)) {
      const session = visit(visitors.get(visitor))
      visitors.delete(visitor) // with their tokens: from here on the app signs in for itself
      await session.complete(href)
      const { storage } = session.connection()
      storages.add(storage)
      writeFileSync('storages.json', JSON.stringify([...storages]))
      response.end('Connected. You can close this page.')
      return update(storage)
    }
    response.writeHead(404).end()
  } catch (error) {
    console.error('not connected:', error.code ?? error.name, error.description ?? '')
    response.writeHead(400).end('Club Calendar is not connected. Try again.')
  }
}).listen(8787, () => console.log('Listening on port 8787'))

async function updateAll() {
  for (const storage of storages) await update(storage)
  setTimeout(updateAll, 60_000)
}
updateAll()
```

The server learns which storage to work on from the connection it finished itself. It never takes that address from the browser, because anyone could send someone else's.

Start it:

```shell
node --experimental-strip-types --env-file=.env server.js
```

The first flag lets Node read the TypeScript file that `hypersona add` made. Newer versions of Node do so without it, and older ones print a warning that does no harm.

```text
Listening on port 8787
```

Open `/client.json` at your tunnel's address. You see your app's name and a public key with `x` and `y`, and no `d`, which is the private part.

## 7. Register the app and connect

1. Open `https://app.hypersona.org/admin/developer`, and pick a developer name if you have none.
2. Choose **Register an app**, then **I host my own document**. Paste your tunnel's address with `/client.json` behind it, and choose **Register app**. The app's page says "Ready to connect."
3. Open your tunnel's address in the same browser and choose **Connect with Hypersona**.
4. Go through the steps. One of them asks "Let Club Calendar work while you're away?". Leave **Works while you're away** on, and choose **Connect to Personal**, or the name of your own persona, at the end.

The page says "Connected. You can close this page." Close it. Your server's terminal shows the first update:

```text
2:34:45 PM 2 added, 0 changed
```

In Hypersona, your Overview now lists Events, with "Seed swap" and "Pruning workshop" in it.

## 8. Watch it work without you

The club moves the seed swap. In `club.ics`, change `LOCATION:Village hall` to `LOCATION:Old greenhouse` and save. No page of Club Calendar is open, and nobody is signed in to it. Within a minute the terminal says:

```text
2:40:47 PM 0 added, 1 changed
```

Open "Seed swap" in Hypersona: it is in the old greenhouse, last changed by Club Calendar. Activity lists what your server did under the app's name, marked "While you were away", so the person can always see it.

## 9. Stop it, as the person

In Hypersona, open **Apps & assistants**, choose Club Calendar, and switch off **Works while you're away**. The next updates fail:

```text
2:41:47 PM not updated: invalid_token 401
2:42:47 PM not updated: invalid_grant 400
```

The first line is the token your server still held, which stopped working at once. The second is Hypersona refusing a new one. Your key is still good, but the key only says who you are. What you may do is up to the person.

Switch it on again, and the next update works. You did not have to restart anything, and the person did not have to connect again.

## If it does not work

- **`not connected: invalid_authorization_details`.** The sentence after it says why. If it is about a key, Hypersona found no usable one in your document: check that the tunnel runs and that `APP_URL` is its address, then start the server again. If it names a kind, Hypersona does not know that kind: compare the `access` in your `server.mjs` with the one above.
- **`not connected: invalid_client`.** Hypersona knows no app at the address in `APP_URL`. Check that it is your tunnel's address, without a slash at the end. If you started the tunnel again, it has a new one: put that in `APP_URL`, start the server again, and register the app at the new address.
- **`not updated: invalid_grant` while the switch is on.** You made a new key after you registered. Hypersona keeps a copy of your public key for at most five minutes, so wait that long.

## Clean up

Choose **Turn off access** on Club Calendar's page in **Apps & assistants**, and delete the two events if you don't want to keep them: they are the person's, so they stay when an app goes. Delete the app on its page under **Your apps**. Then stop the server and the tunnel, and delete the `club-calendar` folder with the key in it.

## What a finished app adds

[Calendar Feeds](https://github.com/hypersona-org/calendar-feeds) works the same way: one visit, one key, and an update that writes only the difference. It runs on Cloudflare and follows any calendar link a person pastes. These are the parts to read when you take your own app further:

| What it adds | Where |
| --- | --- |
| It gives the tokens of the visit back at once, and tells when a person has stopped it | [`src/server/auth/hypersona.ts`](https://github.com/hypersona-org/calendar-feeds/blob/main/src/server/auth/hypersona.ts) |
| It opens links that strangers paste, and refuses the ones that lead into a private network | [`src/server/link/open.ts`](https://github.com/hypersona-org/calendar-feeds/blob/main/src/server/link/open.ts) |
| It reads repeating events, whole days and time zones, which your `update.js` does not | [`src/server/calendar/read.ts`](https://github.com/hypersona-org/calendar-feeds/blob/main/src/server/calendar/read.ts) |
| It decides when an event that is gone from the calendar may be deleted | [`src/server/update/plan.ts`](https://github.com/hypersona-org/calendar-feeds/blob/main/src/server/update/plan.ts) |
| It waits when Hypersona is busy, and makes sure that trying again adds nothing twice | [`src/server/calendars/storage.ts`](https://github.com/hypersona-org/calendar-feeds/blob/main/src/server/calendars/storage.ts) |

For an app with many people, [Work while the person is away](../../how-to/sign-in-as-a-service/) has the rest: the limit on token requests, replacing a key, and every refusal.
