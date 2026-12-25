---
title: "Quickstart"
description: "Run a to-do app that keeps its list in your own Hypersona, with no backend: register it, start it, connect it, and see the three SDK calls that do the work."
mode: tutorial
verified:
  commit: 2dd21956558d354ed3f7fb4f2771962a494340b1
  evidence: "Ran on 2 Dec 2026 in a cloud session: git clone of hypersona-org/todo-demo at a7fabe0 (SDK 0.3.0), npm install, npm run dev. Picking a developer name, registering the app, the consent screen text, connecting and adding a to-do ran in Chromium against a local dev server at this commit standing in for app.hypersona.org. The code excerpts are copied from src/main.ts at a7fabe0, shortened where marked. Ran on 11 Dec 2026: a .env whose line is wrapped in quotes, as echo in the Windows Command Prompt writes it, leaves VITE_CLIENT_ID unset in Vite 7.3.8 (todo-demo at cd4d0ec), so the app falls back to its own client.json. On 22 Dec 2026 the footer's words, the line count and the excerpts were read again in src/main.ts at dc50dc4 (SDK 0.13.0). On 23 Dec 2026 npm run dev ran at hypersona-org/todo-demo 43 (SDK 0.14.1) in a folder without src/todo.ts, and printed the two lines in step 2."
---

In about ten minutes you will have a to-do app running on your computer that stores its list in your own Hypersona, not in a database of yours. It is the open-source [To-do app](https://github.com/hypersona-org/todo-demo): about 150 lines of TypeScript, with no server.

You need an account on `https://app.hypersona.org` (signing in at `https://app.hypersona.org/sign-in` makes one), Node 22.12 or later, and git. Use made-up to-dos.

## 1. Register the app

Hypersona shows every app by name on its consent screen, so an app is registered before anyone connects it. Yours works for your own account at once.

1. Open `https://app.hypersona.org/admin/developer`. The first time, type a developer name, such as `ada`, and choose **Use ada**. It names your apps and cannot change.
2. Choose **Register an app**, then **Hypersona hosts the client ID document**.
3. Fill in **Name** `To-dos`, **App link name** `todos` and **Redirect URI 1** `http://localhost:5173/`, then choose **Register app**.

The app's page shows its client ID, an address: `https://app.hypersona.org/clients/<developer name>/todos`.

## 2. Start it

```shell
git clone https://github.com/hypersona-org/todo-demo
cd todo-demo
npm install
```

In the `todo-demo` folder, make a file named `.env` that holds this one line, with your developer name in place of `<developer name>`:

```text
VITE_CLIENT_ID=https://app.hypersona.org/clients/<developer name>/todos
```

Write it without quotes, and make it in a text editor rather than with `echo` on Windows: the Command Prompt keeps the quotes in the file, and Vite then finds no `VITE_CLIENT_ID`. The app sends its own `client.json` instead, which Hypersona does not know, and connecting fails with `invalid_client`.

Then start the app:

```shell
npm run dev
```

Before Vite starts, the SDK writes the types for the shared `todo` shape:

```text
✓ Pulled 1 binding
  + todo  src/todo.ts  todo@1.5.0#Todo
```

## 3. Connect and add a to-do

Open `http://localhost:5173/` and press **Connect with Hypersona**. After you sign in, Hypersona asks "Let To-dos use your to-dos?", with the reason the app gives and a switch for what it asks: see, add, change and delete to-dos. Press **Connect to Personal**.

Back in the app, type "Water the plants" and press **Add**. A moment later the footer says **All saved**. The to-do is in your persona: reload the page and it is still there.

## The code that did it

It is all in `src/main.ts`, in three SDK calls. The session names the app and asks for one kind of data:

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

The **Connect with Hypersona** button takes that session. Once the person is back, the app keeps a synced copy of their to-dos on the device:

```ts
const todos = openSync(client, todoShape, {
  container: 'To-dos',
  folders: true, // and the lists inside it
  onAuthRequired: () => { /* show the Connect button again */ },
})
```

Adding a to-do is one call. It shows at once, and the SDK stores it in the background:

```ts
todos.insert({ name, actionStatus: 'PotentialActionStatus', dateCreated: new Date().toISOString() })
```

The app holds no schema and no validator: the `todo` shape on ShapeHub says what a to-do is, and Hypersona checks every write against it. [How the To-do app works](../../learn/todo-app-code/) explains each call.

Next, [Build a to-do app with no backend](../../learn/todo-app/) takes the same app offline, into Folio Tasks and Claude, and adds a field in four lines. To see Hypersona from an AI agent first, with no code, [try it with an agent](../agent/).
