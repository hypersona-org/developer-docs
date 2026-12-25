---
title: "Connect with Hypersona"
description: "Add the Connect with Hypersona button to a web app with the TypeScript SDK. The person picks a persona and approves, and your app gets a token limited to what they approved."
mode: how-to
verified:
  commit: c90692f5fe8b580a115d9036ca3c574c2d29a3bd
  evidence: "The code is the SDK agent skill's connect example at this commit (packages/sdk/skills/hypersona/SKILL.md, examples/connect.html; it was packages/sdk/skill/ until 2 Dec 2026), read and not run on staging. OAuthSession, the Connect element, PAR and the consent flow ran in the SDK's tests and the server's tests (AuthorizationServerTest, DeveloperClientsTest, ConsentConnect tests). The hosted client ID document and the loopback redirect rule were read in code (HostedClientDocument, ClientRegistrationRules, CorsOrigins). On 3 Dec 2026 the client ID in step 1 became the app's own client.json, as hypersona-org/todo-demo does at 3f5a92d; read, not run. On 14 Dec 2026 step 3 moved into an async start function (THU-1114): a default Vite 6 build of the old top-level await failed with 'Top-level await is not available in the configured target environment', and the function form built (ran in a scratch Vite project against SDK 0.10.1)."
---

Put one **Connect with Hypersona** button in your app. The person presses it, picks a persona on Hypersona, approves what your app asks for, and comes back connected. From then on your app reads and writes their data with a token that can do exactly what they approved.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the developer preview.

```mermaid
sequenceDiagram
  actor Person
  participant App as Your app
  participant HS as Hypersona
  Person->>App: Press Connect with Hypersona
  App->>HS: Pushed authorization request (PKCE, the kinds it wants)
  HS-->>Person: Sign in, pick a persona, approve
  HS-->>App: Back to your redirect address with a code
  App->>HS: Code for an access token and a refresh token
  App->>HS: Read and write, limited by the grant
```

## Before you start

- A [registered app](../register/). Its client ID is the address of its client ID document: once the app is hosted, its own `client.json`, such as `https://app.example/client.json`; while it runs on `localhost`, the one Hypersona hosts, `{base}/clients/<developer name>/<app link name>`.
- The TypeScript SDK in your app:

  ```shell
  npm install @hypersona-org/sdk
  ```

- The shape your app stores. The steps use `todo` 1.5.0. [Shapes and ShapeHub](../../shapes/) shows how to pick one.

## 1. Set up the session

```js
import { OAuthSession } from '@hypersona-org/sdk/oauth'
import '@hypersona-org/sdk/connect'

const BASE = 'https://app.hypersona.org'

const session = new OAuthSession({
  issuer: BASE,
  clientId: new URL('client.json', location.href).href, // the app's own client ID document
  redirectUri: new URL('./', location.href).href, // one of the redirect URIs you registered
  store: localStorage,                           // stays connected after a reload or a restart
  access: {
    datatypes: ['https://shapehub.org/hypersona/todo@1#Todo'],
    actions: ['read', 'create', 'modify', 'delete'],
    purpose: 'Keep your to-dos in your persona',
  },
})
```

`clientId` is the address of your app's own client ID document, served beside the app. For a local run on `localhost`, use the client ID of a registration Hypersona hosts instead: [Register your app](../register/#2-register-the-app) shows both.

Name each kind by its major version, such as `todo@1#Todo`: access covers every 1.x version, and the token names it the same way. Ask for every kind and action your app needs in this first request. The person sees `purpose` on the consent screen, so write it in their words.

## 2. Add the button

```html
<hypersona-connect></hypersona-connect>
```

```js
document.querySelector('hypersona-connect').session = session
```

On press, the button disables itself, starts the session and sends the person to Hypersona. Use `variant="surface"` on a coloured header and `full-width` in a narrow column. [Brand and wording](../brand/) has the rules for the label and the markup for a page without JavaScript.

## 3. Finish the connection when the person comes back

```js
async function start() {
  const url = new URL(location.href)
  if (url.searchParams.has('state') && (url.searchParams.has('code') || url.searchParams.has('error'))) {
    await session.complete(location.href)        // throws OAuthError, code 'access_denied' when the person said no
    history.replaceState(null, '', url.pathname) // keep the code and state out of the address bar
  }
  const connection = session.connection()        // { subject, storage, name? }, or undefined before complete()
  // read and write (step 4)
}

start().catch(error => { /* tell the person what went wrong */ })
```

Keep `await` inside a function, as `start` does: a bundler's default build, such as Vite's, refuses `await` at the top level of a module.

`storage` is the persona's storage address, `{base}/p/{personaId}/storage`, and `name` is the persona's name to show. Give `storage` to `createClient` as it is: the client takes the service address and the persona from it, so your app never takes the address apart.

## 4. Read and write

```js
import { createClient } from '@hypersona-org/sdk'
import { todoShape } from './todo.js'

const todos = await createClient({ storage: connection.storage, auth: session }).shape(todoShape)
await todos.create({ name: 'Water the plants', actionStatus: 'PotentialActionStatus', dateCreated: new Date().toISOString() })
```

The SDK refreshes the token before it expires. [Read and write typed data](../read-and-write/) covers listing, updating and the refusals.

## What the grant gives your app

The token points at the grant the person approved, and the server checks it on every call:

- Your app reads only the kinds it was granted. Anything else is `404`, as if it were not there.
- A write the grant does not allow is `403`.
- When the person turns your app off in Apps & assistants, its next call is refused.
- The next connection reuses the live grant without a page, when your redirect address is `https`. On `http://localhost` the person confirms with one click each time.

## If it goes wrong

- **`TypeError: Failed to fetch` in the browser.** Your page's origin is not one of your app's registered redirect origins. Serve the page from a registered origin.
- **`OAuthError` with code `access_denied`.** The person refused, or their account is not approved. Say "Hypersona did not connect. Nothing was shared." and show the button again.
- **A page says the app is not reviewed yet.** The person is not the developer, and Hypersona has not reviewed your app. See [Register your app and get it reviewed](../register/).

The endpoints and every parameter are in [OAuth endpoints and tokens](../../reference/oauth/). A person with several personas: see [Let people choose a persona](../choose-a-persona/).
