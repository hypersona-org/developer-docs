---
title: "Build a to-do app with no backend"
description: "Take the To-do app from the quickstart further: see where its data lives, work offline, find the same list in Folio Tasks and Claude, and add a field in four lines."
mode: tutorial
verified:
  commit: 2dd21956558d354ed3f7fb4f2771962a494340b1
  evidence: "Ran on 2 Dec 2026 in a cloud session: git clone of hypersona-org/todo-demo at a7fabe0 (SDK 0.3.0), npm install, npx hypersona shapes pull (wrote src/todo.ts from https://app.hypersona.org/shapes/todo/1.4.0), tsc --noEmit and vite build, before and after the star change in step 4. Steps 1 to 4, and the quickstart before them, ran in Chromium against a local dev server at origin/main 2dd2195 standing in for app.hypersona.org: the Overview and Activity pages, adding and ticking offline, the outbox emptying when back online, and a star surviving a reload. In step 3, Folio Tasks (hypersona-org/folio at 65a52bd) ran locally against the same server: it listed the same to-dos with the star, and marking one done there showed it done in the To-do app about half a second later, without a reload. Asking Claude in step 3 was not run for this page. On 22 Dec 2026, at todo-demo dc50dc4 (SDK 0.13.0), the star change in step 4 was made again as this page now has it: it passed tsc and vite build, and in Chromium a star switched on and off, with the to-dos kept in memory in place of a server."
---

This tutorial takes the To-do app from the [Quickstart](../../start/quickstart/) further. In about fifteen minutes you will see where its to-dos live, keep working while offline, find the same list in Folio Tasks and in Claude, and add a star to each to-do in four lines. You will not write a schema, a validator or a server.

## Before you start

Do the [Quickstart](../../start/quickstart/) first. You have the app running at `http://localhost:5173/`, connected to your persona, with "Water the plants" in the list. Keep using made-up to-dos.

## 1. See where the to-do lives

Open `https://app.hypersona.org/admin` in another tab. Your persona's Overview lists To-dos as a kind of data. Open it: "Water the plants" is there, as a document in the `To-dos` folder, not in the page and not on a server of yours.

Open Activity. It lists each to-do the To-dos app created or changed, and when. Every app and agent with access shows up there, so the person always sees who touched their data.

## 2. Work offline

Turn your network off, or tick **Offline** in your browser's developer tools. Add "Call the bank". It shows in the list at once, and the footer turns to **Offline** with the changes waiting on this device. Tick "Water the plants" too: that waits as well.

Turn the network back on. Within a few seconds the footer says **All saved** again. The SDK kept the writes in an outbox on your device and sent them in order when it could. Reload to check: both are in your persona.

## 3. See the same list elsewhere

Open Folio Tasks at `https://folio.hypersona.org/tasks` and connect it to the same persona. Your to-dos are there, because both apps keep the shared `todo` kind in its home folder in your persona. Tick "Call the bank" in Folio. Back in the To-do app, it shows as done within a few seconds, without a reload.

If you have connected Claude to Hypersona ([Try it with an agent](../../start/agent/) shows how), ask it:

```text
What is on my to-do list in Hypersona?
```

It finds the same to-dos. Three clients, one list, and none of them owns it.

## 4. Add a star to each to-do

The `todo` shape already has a `starred` field, and `npm run dev` wrote it into the binding in `src/todo.ts`. Open `src/main.ts`, find the `item` function, and add a star button before the to-do's name:

```ts
const star = Object.assign(document.createElement('button'), { type: 'button' })
star.onclick = () => todos.update(row.key, { starred: !row.data.starred })
```

A few lines down, `show` puts a to-do's data in its row each time it changes. After `row = now`, add what the star shows:

```ts
star.textContent = row.data.starred ? '★' : '☆'
star.setAttribute('aria-label', `Star: ${row.data.name}`)
```

Then put it in the row: change `li.append(box, name, remove)` to `li.append(box, star, name, remove)`.

Save. Vite reloads the page. Star a to-do, and open it in Folio Tasks: it is starred there too. You changed the app, not the data model, because the data model belongs to the shape.

TypeScript checks the field name against the binding, so `todos.update(row.key, { stared: true })` does not compile. Hypersona checks the value too: a write the shape does not allow is refused, and nothing is stored.

## 5. Clean up

To stop the app reaching your data, open **Apps & assistants** in Hypersona and turn To-dos off. Its next request is refused, and the app shows **Connect with Hypersona** again. Your to-dos stay in your persona, and Folio and Claude still see them. Delete the test to-dos in Folio or in the app before you turn it off if you do not want to keep them. The registration stays in the Developer area, ready for the next time you run the app.

[How the To-do app works](../todo-app-code/) explains each part of `src/main.ts`: the session, the button, the persona and the sync.
