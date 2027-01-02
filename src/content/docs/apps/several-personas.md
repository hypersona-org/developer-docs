---
title: "Work in several personas"
description: "An app that shows Work and Personal side by side asks for several personas in one approval. It gets a connection of its own in each, so switching sends nothing and one persona's token never opens another."
mode: how-to
verified:
  commit: 0e36a883
  evidence: "On 29 Dec 2026 the example on this page, taken from the page and built with Vite, ran in Chromium against a local server of v8.7.1 (0e36a883), the version in production, with apps-several-personas off as there, and with @hypersona-org/sdk 0.18.1 from npm (THU-1259): connect in Personal, add Work with the button, add a to-do in each, reload, stay in Personal, come back with a refusal, add a third persona, turn the app off in Work and see it leave the list in two tabs. That a persona whose end date has passed leaves the list in two tabs, and that the person can pick it again, ran the same day in the review of this page, with the same versions. That every persona of a person lists and opens the same shared to-do, each after the person allowed it there, ran on 28 Dec 2026 in a temporary test on v8.7.0. Two personas on one device, with their rows and waiting writes apart and one live at a time, ran in the SDK tests (test/two-personas.test.ts, test/personas.test.ts). A connection of someone else on the same device, and visit of an entry in a browser, were read in code. Updated 2 Jan 2027 for several personas in one approval, on in production since that day (multiple_personas_supported read from the metadata of https://app.hypersona.org): the example of this version of the page ran in Chromium with @hypersona-org/sdk 0.22.0 from npm against a local server with apps-several-personas on, at hypersona-app main 929df55a and one later change that touches no approval; between 8.10.0, the version in production, and that commit nothing in the approval or the tokens changed. The person picked Personal and Work at once, added a to-do in each, reloaded, refused once and kept both, added a third persona on the page with the connected ones on, and turned the app off in Work, which left the list in two tabs. That a connected persona which is switched off on the approval page stays connected ran in the server's own browser test, ConnectTogetherBrowserTest. Not run with a sign-in on the hosted service, and not in Safari, Firefox or on a phone."
---

Your app can show a person's Work and Personal to-dos in one list. It asks for several personas in one approval, the person picks which, and the SDK gives your app a connection of its own in each. Most apps need one persona and should stay with [one](../choose-a-persona/). Work in several only when your app puts them side by side, as a calendar or a to-do list does.

The steps build this example: one list with the to-dos of every persona the person picked, a choice of where a new one goes, and a button to add a persona.

## Before you start

- An app that connects with the SDK, as in [Connect with Hypersona](../connect/).
- The binding for the kind it keeps. `npx hypersona add todo` writes `src/kinds/Todo.ts` for the example.
- An account with two personas. The person adds one in Hypersona with **New persona**.

## 1. Ask for several personas

Set `multiplePersonas` on the session, next to the kinds your app asks for. It needs `access`, and it does not go together with `resource`, which names one persona.

```js title="src/main.js"
import { createClient } from '@hypersona-org/sdk'
import '@hypersona-org/sdk/connect'
import { OAuthSession } from '@hypersona-org/sdk/oauth'
import { todoShape } from './kinds/Todo.js'

const session = new OAuthSession({
  issuer: 'https://app.hypersona.org',
  clientId: new URL('client.json', location.href).href,
  redirectUri: new URL('./', location.href).href,
  store: localStorage,
  multiplePersonas: true,
  access: {
    datatypes: ['https://shapehub.org/hypersona/todo@1#Todo'],
    actions: ['read', 'create'],
    purpose: 'Show your to-dos in one list',
  },
})
```

The approval page then has a switch for each persona. The person answers once for what your app may do, and that answer counts for every persona they switch on, ten at most. They can switch on just one, so your app has to work with a single persona too.

## 2. Show them side by side

`session.personas()` gives an entry for each persona: `storage`, its address, `name`, and `auth`, the tokens for that storage and no other. An entry is what `createClient` takes, so switching to another persona is taking another entry and sends nothing.

```html title="index.html"
<hypersona-connect></hypersona-connect>
<form hidden>
  <input name="task" aria-label="New to-do" required>
  <select name="where" aria-label="Persona"></select>
  <button>Add</button>
  <button type="button" name="more">Add a persona</button>
</form>
<ul></ul>
<p role="status"></p>
<script type="module" src="./src/main.js"></script>
```

```js title="src/main.js"
const connect = document.querySelector('hypersona-connect')
const form = document.querySelector('form')
const list = document.querySelector('ul')
const status = document.querySelector('[role=status]')
const { task, where, more } = form.elements

const todosIn = persona => createClient(persona).shape(todoShape)
const called = ({ name }) => name ?? 'Persona without a name'

let latest = 0
async function show(note = '') {
  const turn = ++latest
  const personas = session.personas()
  connect.hidden = personas.length > 0
  form.hidden = personas.length === 0
  where.replaceChildren(...personas.map(persona =>
    new Option(called(persona), persona.storage, false, persona.storage === where.value)))

  const read = await Promise.allSettled(personas.map(async persona => (await todosIn(persona)).list()))
  if (turn !== latest) return // the personas changed while this was reading

  const rows = personas.flatMap((persona, index) =>
    (read[index].value ?? []).map(({ data }) => ({ data, from: called(persona) })))
  rows.sort((a, b) => a.data.dateCreated.localeCompare(b.data.dateCreated))
  list.replaceChildren(...rows.map(({ data, from }) =>
    Object.assign(document.createElement('li'), { textContent: `${data.name} (${from})` })))

  const silent = personas.filter((_, index) => read[index].status === 'rejected').map(called)
  status.textContent = silent.length > 0 ? `No answer for ${silent.join(', ')}. Try again.` : note
}
```

Each persona is read by itself, so one that does not answer hides nothing of the others. Show which persona an item is in: the person keeps them apart for a reason.

## 3. Let the person choose where a new one goes

```js title="src/main.js"
form.onsubmit = async event => {
  event.preventDefault()
  const persona = session.personas().find(({ storage }) => storage === where.value)
  await (await todosIn(persona)).create({
    name: task.value,
    actionStatus: 'PotentialActionStatus',
    dateCreated: new Date().toISOString(),
  })
  task.value = ''
  await show()
}
```

Put a new item in the persona on screen or in one the person chose, never in all of them. Hypersona names no default for an app, so ask once and remember it, or show the choice as this form does.

## 4. Let the person add a persona

`start({ persona: 'ask' })` opens the approval page with the connected personas switched on, and the person adds one there. A persona they switch off on that page stays connected: they turn your app off in Hypersona, under **Apps & assistants**.

```js title="src/main.js"
more.onclick = async () => {
  location.href = (await session.start({ persona: 'ask' })).href
}

session.addEventListener('personas-changed', () => show())

async function begin() {
  connect.session = session
  const url = new URL(location.href)
  let note = ''
  if (url.searchParams.has('state') && (url.searchParams.has('code') || url.searchParams.has('error'))) {
    await session.complete(location.href).catch(() => { note = 'Nothing new was connected.' })
    history.replaceState(null, '', url.pathname)
  }
  await show(note)
}

begin()
```

`personas-changed` fires when a persona comes or goes, in every open tab. `detail.added` holds the new entries, one or more. `detail.removed` holds the `storage` of each persona your app has lost: the person turned it off there, its access there reached the end date, or it signed out. Drop what you kept from that storage. Draw the list again on this event, also after `complete()`: the SDK fetches the tokens of each persona by itself, and when the server is busy one can come in some seconds after the others.

`disconnect()` signs out of all of them. The list is of the device, not of one account: someone else who signs in on the approval page adds their persona to it. On a shared device, call `disconnect()` before another person connects.

## Live updates and what others share

- **A copy on the device.** [`openSync`](../../reference/typescript-sdk/#work-offline) works on an entry as on any client, with a copy for each persona. Changes made elsewhere arrive at once in one persona at a time, because a page holds one event stream. The others check every 30 seconds (`refreshEvery`), and `refresh()` reads now.
- **What others share.** People share with the person, not with one persona, so `createClient(persona).sharedWithMe()` can list the same thing for every entry. Show it once. `persona.visit(storage)` opens it, as `session.visit` does in [Open what others share](../shared-with-you/).

## If it goes wrong

- **A persona the person picked is not there.** The server did not answer for it, twice, or the person switched on fewer than you expected. Your app works in the others, and **Add a persona** asks again.
- **`TypeError` when the session is made.** `multiplePersonas` was given together with `resource`, or without `access`.
- **A persona disappears from `personas()`.** The person turned your app off there, or its access there reached the end date. Each persona has an end date of its own, so they can go on different days. The first request to its storage answers `401`, the entry goes, and the others go on. The person can add it again.

The request and the token exchange underneath are in [OAuth endpoints and tokens](../../reference/oauth/#several-personas-in-one-approval), and every option is in the [TypeScript SDK reference](../../reference/typescript-sdk/#several-personas).
