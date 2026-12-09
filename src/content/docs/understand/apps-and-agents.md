---
title: "Apps and agents"
description: "Apps reach a persona's store over LWS, agents over MCP. Both doors lead to the same documents, under the same grants, so an app and an agent work on one to-do."
mode: explanation
verified:
  commit: d99cf4c4ba7f89c09059460f825c952be1133839
  evidence: "Read in code at this commit: LWS resources and MCP tools both call StorageService; the shape check on every write; ETag versions over LWS and the version in MCP answers; the grant read on every call over both; separate token audiences for storage and /mcp; pre-trusted MCP client documents; approval links only on MCP tool refusals; app registration in the developer area."
---

An app and an agent reach the same store, under the same kind of grant, and see the same documents. They differ in three things: the protocol they speak, how Hypersona knows them, and how they ask the person for more. So a to-do your app writes is the to-do the person's agent reads, and the other way round.

```mermaid
flowchart LR
  app[Your app] -->|"LWS: GET, POST, PUT"| server
  agent[Claude, ChatGPT] -->|"MCP: find, read, create_resource"| server
  server[Hypersona: shape check and grant check] --> store[(The persona's store)]
```

## Apps speak LWS, plain HTTP on the store's addresses

LWS (Linked Web Storage) is a storage protocol in development at the W3C. You `GET` a document to read it, `POST` a document into a folder to create it, `PUT` to replace it and `DELETE` to remove it, and the answers are ordinary status codes: `201 Created`, `404 Not Found`, `412 Precondition Failed`, or `422` with what broke the shape.

You rarely write those requests by hand. The [TypeScript SDK](../../reference/typescript-sdk/) turns them into typed calls such as `todos.insert({ name: 'Water the plants', … })`, and keeps a synced copy on the device. Because LWS is plain HTTP, any language can call it too.

Hypersona knows an app because you register it, so the consent screen can show its name and say whether Hypersona has reviewed it. [Register your app](../../apps/register/) takes a minute, and your own account can use the app at once.

## Agents speak MCP, the protocol assistants use for tools

MCP (Model Context Protocol) is how assistants such as Claude and ChatGPT call outside tools. Hypersona's MCP server is at `https://app.hypersona.org/mcp`. An agent calls `whoami` to learn the persona, `find` to look up documents by kind, `read` to open one, and `create_resource` or `update_facts` to write.

Well-known agents need no registration, because Hypersona already knows them. The person adds Hypersona as a connector in their assistant, signs in, picks a persona and approves. When an agent later needs something the grant does not cover, its tool call answers with a link the person opens to approve it. [Connect an agent over MCP](../../agents/mcp/) lists the agents and the tools.

## Both doors lead to one store

The two protocols are two ways into one store, not two copies of it. A document has one address, which an app requests over HTTP and an agent passes to `read`. A write from either side is checked against the same shape and refused with the same reasons. Both carry the document's version, so when an app and an agent change the same to-do, the one that writes second is told and reads it again. And both are limited by a grant on every call: what is `404` to an app is not found to an agent.

What they never share is a token. A token for storage is refused on `/mcp`, and a token for `/mcp` is refused on storage, so a token that leaks from one cannot be used on the other.

## Build an app for your screens, and let agents come to the data

Build an app with the SDK when you are writing the screens people use. When you want people's assistants to work with the same data, there is no second integration: they connect to Hypersona over MCP themselves. Most products get both at once. The To-do app is an app, and the person's Claude reads the same list over MCP.
