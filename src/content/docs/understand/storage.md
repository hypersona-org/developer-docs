---
title: "Storage"
description: "A persona's store is a tree of folders and documents, each with one address. Documents are kept as written, every write gets a version, and the store knows what kinds it holds."
mode: explanation
verified:
  commit: d99cf4c4ba7f89c09059460f825c952be1133839
  evidence: "Read in code at this commit: the LWS tree under /p/{personaId}, the storage description at /p/{personaId}/storage, documents kept with their media type and a metadata resource per resource, ETag versions and 412 on a stale If-Match, update_facts writing the document back compacted with its own context, one home folder per kind and persona (ShapeFolders, GrantedHomes; server.md, Linked Web Storage), the type index written in the write's transaction and major-range search (server.md). The pre-launch review of 2 Dec 2026 confirmed the index timing and the update_facts form."
---

A persona's store is a file system for typed data. It holds folders and documents, every one at its own address, and any client of the persona can hand that address to another and mean the same thing. What makes it more than a file system is that it knows what kind each document is: so it checks the document against its shape, gives each kind a home folder that every app shares, and finds documents by kind wherever they are. Every write also gets a version, so two clients never overwrite each other unnoticed.

```mermaid
flowchart LR
  persona[Persona] --> root[Storage root]
  root --> folder[Folder: To-dos]
  folder --> doc[Document: Water the plants]
  doc --> bytes[The JSON-LD you sent]
  doc --> meta[Metadata: title, shape]
```

## Every folder and document has one address

A **container** is a folder: it holds other resources. A **document** holds bytes, such as JSON-LD, Markdown or an image. Each has one address, `https://app.hypersona.org/p/<persona id>/r/<id>`, and it is the same address over LWS and over MCP.

A client starts from the persona's storage description at `https://app.hypersona.org/p/<persona id>/storage`. It names the root folder and the places to search. The SDK reads it for you.

## The store keeps your documents, not tables of its own

The store keeps the bytes a client sent and serves them back with their media type. A to-do saved as JSON-LD comes back as JSON-LD, and a PDF comes back as that PDF. Next to each resource sits its **metadata**: what is said about it rather than in it, such as its title and the shape it declares.

The bytes can change without your app changing them. When an agent edits one fact of a JSON-LD document with the `update_facts` tool, the server writes the whole document back in its own JSON-LD form. So an app reads a document as JSON-LD data, not as the exact text it once sent. The SDK does this for you.

## Each kind has a home folder

In each persona, every kind of data has one **home**: a folder the server makes the first time the person lets a client add that kind. The SDK writes new documents there, and so do agents that name no folder. That is why the To-do app and Folio Tasks show one list: both write to-dos into the to-do home, and neither had to agree on a folder name.

A home decides where documents go, not who may see them. Access follows the kind, wherever a document sits.

## Every write gets a version

Each write answers with a version, as an HTTP `ETag`. A client that changes a document sends the version it read. If another client wrote in between, the store refuses the change with `412 Precondition Failed`, and nothing is written. The client reads the newer version and decides what to do.

That is how an app and an agent share one to-do without overwriting each other, with no locks and no server of your own.

## The store knows what kinds it holds

The server keeps a **type index**: for every document, the kinds it has. A search by kind finds every to-do in the persona, in whatever folder an app put it. Searching by the major version, such as `https://shapehub.org/hypersona/todo@1#Todo`, finds to-dos saved under any 1.x version.

The index is written together with the document, so a search finds a to-do as soon as its write has answered.

## The store checks shapes, the grant decides access

When a document declares a shape, the store checks every write to it. What the store does not decide is who may read it: that is the [grant](../grants/). A document is visible to a client only when the client's grant names its kind.

Addresses, methods and limits are in [LWS paths, verbs, and limits](../../reference/lws/).
