---
title: "How Hypersona works"
description: "The Hypersona model in four layers: a persona's store, shapes that type the data, two doors for apps and agents, and grants the person controls."
mode: explanation
verified:
  commit: d99cf4c4ba7f89c09059460f825c952be1133839
  evidence: "Read in code at this commit: one StorageService behind LWS and MCP, the shape check on write, the grant read on every call (404 for a kind the grant leaves out, 403 for a missing action), persona isolation, the access log retention (P90D in application.properties). The @ form of shape IRIs and the major-range search are served at this commit (server.md). The To-do app, Folio Tasks and a live update between them ran on 2 Dec 2026 against a local dev server at 2dd2195."
---

Most apps keep their own copy of your data. Your to-dos live in the to-do app, your notes in the notes app, and an AI assistant sees none of them unless someone builds a connector. Hypersona turns that around. The data lives in one store that belongs to the person, and every app and agent is a client that the person lets in.

```mermaid
flowchart LR
  app[Your app] -->|LWS over HTTP| store
  agent[Their agent] -->|MCP| store
  subgraph store[A persona's store]
    todo[To-do, shape Todo]
    note[Note, shape Note]
  end
  grant[Grants the person approved] -.-> app
  grant -.-> agent
```

## The data lives in a persona's store

A person signs in to Hypersona with an account, and the account owns one or more **personas**, such as Personal and Work. Each persona owns one store: a tree of folders and documents with an address for every one of them, like `https://app.hypersona.org/p/<persona id>/r/<id>`.

An app never sees the account. It acts as one persona, and it reads and writes that persona's store. When the person stops using the app, the documents stay where they are, ready for the next app.

[Personas](../understand/personas/) and [Storage](../understand/storage/) say more about each.

## A shape says what a kind of data looks like

If many apps write into one store, they have to agree on what a to-do is. A **shape** is that agreement. The `Todo` shape says a to-do has one `name`, one `actionStatus` (not started or done) and one `dateCreated`, and may have a due date, a star and tags.

The store enforces it. A document that declares a shape is checked on every write, whichever client sends it, and a write that breaks the shape is refused with the field that failed. So your app can trust a to-do an agent wrote, and the agent can trust yours.

Shapes are published in packages on **ShapeHub**, the public catalogue. Each shape has a name that includes its version, such as `https://shapehub.org/hypersona/todo@1.5.0#Todo`. You pick an existing shape when one fits, so your app and every other app that uses it see the same data. [Shapes and ShapeHub](../shapes/) explains packages and versions.

## Apps and agents come in through two doors

An app speaks **LWS** (Linked Web Storage), a storage protocol of plain HTTP requests in development at the W3C: `GET` a document, `POST` a new one into a folder, `PUT` a change. The TypeScript SDK wraps it. An agent such as Claude or ChatGPT speaks **MCP** (Model Context Protocol) at `https://app.hypersona.org/mcp`, with tools like `find`, `read` and `create_resource`.

Both doors lead to the same store through the same code. A to-do your app writes over LWS is the to-do the agent reads over MCP, at the same address and at the same version. When both change it, the one that writes second is told the to-do changed and reads it again, so neither overwrites the other unnoticed. [Apps and agents](../understand/apps-and-agents/) compares the two.

## A grant says what each client may do

The person decides what each client gets, kind by kind. When your app connects, it asks for the kinds it needs (to-dos, say) and the actions (see, add, change, delete). The person approves on Hypersona's consent screen and picks which persona the app may use. The result is a **grant**: one client, one persona, a list of kinds and actions.

The app's token points at the grant, and the server reads the grant on every request. So a document of a kind the grant leaves out answers `404`, as if it were not there, and your app cannot even tell that the person keeps notes. An action the grant leaves out answers `403`, and an agent gets a link the person opens to approve more. And when the person turns your app off, its very next request fails.

The person sees every app and agent with access, and every change they made in the last 90 days, on their own Activity page. [Grants and consent](../understand/grants/) goes deeper.

## One to-do, three clients, no database

Here is how the layers meet. A person connects the [To-do app](../learn/todo-app/) and allows it to keep to-dos in their Personal persona. They add "Water the plants". The app writes a document of shape `Todo` into the store, and the store checks it.

Later they ask Claude, connected to the same persona, "what is on my list?". Claude calls `find` for to-dos and reads the same document. When they tick it off in Folio Tasks, a third client, the To-do app hears about the change and shows it done.

None of the three clients ran a database. None of them can see the person's notes, because no grant names notes. And if the person turns the To-do app off tomorrow, their to-dos are still there, in Claude and in Folio.

The [Quickstart](../start/quickstart/) runs the To-do app, and [Build a to-do app with no backend](../learn/todo-app/) adds Folio and Claude to it.
