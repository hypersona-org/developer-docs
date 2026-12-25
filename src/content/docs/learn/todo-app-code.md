---
title: "How the To-do app works"
description: "A walk through the To-do app's one TypeScript file: the session that asks for one kind, the Connect button, the persona, and the sync that keeps a copy on the device."
mode: explanation
verified:
  commit: d99cf4c4ba7f89c09059460f825c952be1133839
  evidence: "Read in hypersona-org/todo-demo at a7fabe0 (src/main.ts, hypersona.json, package.json) against @hypersona-org/sdk 0.3.0 (packages/sdk/src/oauth.ts, client.ts, sync.ts at this commit). Built with tsc and vite on 2 Dec 2026. On 22 Dec 2026 the excerpts and the way a failed or refused connection shows were read again in src/main.ts at dc50dc4 (SDK 0.13.0). On 23 Dec 2026 the excerpts were read again in the change that moves the app to todo 1.5.0 and SDK 0.14.1 (hypersona-org/todo-demo 43); that change was run with both a 1.4.0 and a 1.5.0 binding against a local server 8.4.0."
---

The To-do app has no backend because Hypersona does a backend's work: it signs the person in, stores their to-dos, checks each one against a shared shape, and tells the app when another client changes one. What is left for the app is one file, `src/main.ts`, that asks for one kind of data, connects, and keeps a synced copy of it on the device. The rest draws a list.

If you have not run the app yet, the [Quickstart](../../start/quickstart/) does that in five minutes.

## The app asks for one kind, in the person's words

```ts
const session = new OAuthSession({
  issuer: BASE,
  clientId: CLIENT_ID,
  redirectUri: new URL(import.meta.env.BASE_URL, location.origin).href,
  store: localStorage,
  access: {
    datatypes: ['https://shapehub.org/hypersona/todo@1#Todo'],
    actions: ['read', 'create', 'modify', 'delete'],
    purpose: 'Keep your to-dos in your own Hypersona',
  },
})
```

`OAuthSession` is the SDK's sign-in. `access` is what the consent screen shows: the kind of data by its shape (`todo@1#Todo`, every 1.x version of the shared to-do), the four actions, and a purpose the person reads. The app asks for to-dos only. It could not see the person's notes even by mistake, because no grant would name them.

`store: localStorage` keeps the connection across reloads. `redirectUri` must be one of the addresses you registered.

Under the hood this is OAuth 2 with PKCE and a pushed authorization request. The app has no client secret, because a browser cannot keep one; the client ID is the address of the document that describes the app. [Connect with Hypersona](../../apps/connect/) covers the options.

## The button sends the person to Hypersona and back

```ts
connect.session = session   // the <hypersona-connect> element

if (params.has('state')) {
  await session.complete(location.href).catch((error) => { /* say why, and stay on the welcome screen */ })
  history.replaceState(null, '', location.pathname)
}
```

`<hypersona-connect>` is the Connect with Hypersona button, from `@hypersona-org/sdk/connect`. Given a session, it starts the sign-in when pressed. The person signs in on Hypersona, picks a persona, approves, and comes back to the app with a code in the address. `session.complete` trades that code for tokens. If the person said no, it throws, and the app says so and stays on its welcome screen.

From then on the session holds a short-lived access token and refreshes it by itself. The app never sees the person's password or email address.

## The connection names the persona

```ts
const connection = session.connection()
const persona = connection && /\/p\/([^/]+)\/storage$/.exec(new URL(connection.storage).pathname)?.[1]
```

`connection()` returns the persona's storage address, `https://app.hypersona.org/p/<persona id>/storage`, and its name for the footer. The app takes the persona id from that address, because the client in the next step is made for one persona.

## A synced copy of one kind

```ts
const client = createClient({ base: BASE, persona, auth: session })
const todos = openSync(client, todoShape, {
  container: 'To-dos',
  folders: true,
  onAuthRequired: () => { /* show the Connect button again */ },
})
```

`createClient` points at one persona's store and attaches the session's token to every request. `openSync` opens one kind in it, to-dos, and keeps a copy on the device, built on TanStack DB:

- The SDK writes into the to-do kind's home folder. The server keeps one home per kind in each persona, and makes it the first time the person lets an app add to-dos. Folio Tasks writes there too, which is why both apps show one list.
- `container: 'To-dos'` names the folder apps used before the server kept homes. The SDK still reads it, so to-dos saved there before still show. `folders: true` reads the folders inside it as well.
- To-dos that other apps saved under another 1.x version of the shape show too.
- `onAuthRequired` runs when Hypersona no longer accepts the token, for example because the person turned the app off. Writes wait in the outbox, and the app shows the Connect button again.

The rest of the file talks only to `todos`:

```ts
todos.insert({ name, actionStatus: 'PotentialActionStatus', dateCreated: new Date().toISOString() })
todos.update(row.key, { actionStatus: 'CompletedActionStatus', endTime: new Date().toISOString() })
todos.remove(row.key)
todos.rows.subscribeChanges(render)
```

Each change shows at once and goes into an outbox. The SDK sends it to Hypersona in the background, retries while the device is offline, and `todos.pending()` says how many are waiting. Changes made elsewhere, in Folio or by an agent, arrive over the store's event stream and update `todos.rows`, so the list changes without a reload. If two clients changed the same to-do, the server refuses the write that was based on the older version. The SDK reads the newer one and keeps both changes when they touch different fields; when both changed the same field, the stored value stays and the row is marked as a conflict for the app to show.

## The types come from the shape

The app does not define what a to-do is. `hypersona.json` names the shared package and the kind to generate:

```json
{
  "manifestVersion": 1,
  "dependencies": { "todo": { "package": "https://shapehub.org/hypersona/todo", "version": "^1.5.0" } },
  "generate": { "folder": "src", "kinds": { "todo": "todo/Todo" } }
}
```

`npm run dev` and `npm run build` run `hypersona shapes pull` first, which reads the shape's JSON Schema and JSON-LD context from ShapeHub and writes `src/todo.ts`: the `Todo` type and the `todoShape` binding. That file is not kept in git, so the app is always built against the shape as ShapeHub serves it. `hypersona.lock.json` pins the version, 1.5.0 today, until `npx hypersona update` moves it.

The types help you write correct code. They are not what keeps the data correct: Hypersona checks every write against the shape on the server, whichever client sends it.

[Read and write typed data](../../apps/read-and-write/) and [React to changes](../../apps/notifications/) cover these SDK calls with every option. When no shared shape fits your own app, [Make your first shape package](../../shapes/first-package/).
