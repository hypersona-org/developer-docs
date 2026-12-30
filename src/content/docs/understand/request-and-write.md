---
title: "A request and a write, step by step"
description: "What Hypersona does with one request from your app or agent: who is calling, which persona, what the grant allows, and how a write is checked, versioned, indexed and announced before your app hears back."
mode: explanation
verified:
  commit: 2dd21956558d354ed3f7fb4f2771962a494340b1
  evidence: "Read in code and in the engineering architecture page at this commit, not run: one token selects one persona (BearerToken, BearerClaims), admission by one route table (AdmissionGate, Routes), the grant read per request (AccessDecisionPoint), 401 for another persona's token and 404 for another account's session (server.md, Linked Web Storage), the version decided first under the row lock (StorageService.decide before verify), then the write guards inside the transaction: the shape check (ConformanceGuard) and the consent check on the types written (WrittenTypesGuard), the type index written in the same transaction (TypeIndexer), and change notices sent after the commit only (ResourceUpdates, LWS notifications). The pre-launch review of 2 Dec 2026 confirmed the index timing. The live update between Folio Tasks and the To-do app ran on 2 Dec 2026 against a local dev server at this commit. Updated 26 Dec 2026 for the switch to one identifier per person (HYPERSONA_OP_SUBJECT=person, THU-384), merge and release only once it is on in production. Read in code at hypersona-app v8.5.0 (ConsentTokens: the persona comes from aud for storage and from the grant for MCP); not run against production. Updated 30 Dec 2026 for version 8.8.0: an agent's connection that reaches two personas ran against the hosted service (whoami, find and create_resource in the second one)."
---

Before a request from your app or agent touches the store, Hypersona settles who is calling, which persona they act as, and what the grant allows. A write then goes into one transaction, where the server checks that it is based on the current version, that it fits its shape, and that the grant covers what it holds, and records the kinds it holds. Only when that has committed does your app get its answer and do other clients hear about the change.

You never call these steps yourself, but their order explains the answers you see most often.

```mermaid
flowchart TD
  req[Request] --> who{Valid credential?}
  who -->|no| e401[401]
  who -->|yes| persona{This persona?}
  persona -->|no| e401b[401 or 404]
  persona -->|yes| grant{Grant covers it?}
  grant -->|kind not given| e404[404]
  grant -->|action not given| e403[403]
  grant -->|yes| write{A write?}
  write -->|no| read[Read answered]
  write -->|yes| tx[One transaction]
  tx -->|stale version| e412[412, nothing stored]
  tx -->|breaks the shape| e422[422, nothing stored]
  tx -->|holds a kind not given| e403b[403, nothing stored]
  tx -->|commits| ok[201 or 204, then change notices]
```

The codes are the LWS answers. An agent over MCP gets the same refusals as tool errors.

## An app's token acts as one persona

A few addresses answer anyone, such as the storage description and ShapeHub's list of shapes. Every other request needs a credential.

The token your app holds is for exactly one persona. Its subject is the person, it names the client and the grant, and its audience is the persona's storage. An app that works in two personas holds a token for each.

An agent's token gets its persona from the grant. The person can add more personas to an agent's connection, and then each call works in one of them, under the grant the agent has there. [Connect an agent over MCP](../../agents/mcp/#one-connection-can-reach-several-personas) explains it.

A token that has expired, been revoked, or was issued for another persona answers `401 invalid_token`, whatever path it asks for. That is the answer your SDK turns into "connect again". A token for storage is also refused at `/mcp`, and an agent's token is refused on storage, so a token that leaks from one door does not open the other.

## The grant is read on every request, not stored in the token

Next the server reads the grant the token points at. It decides two things, and they answer differently on purpose:

- A **kind** the grant leaves out answers `404`, exactly like a document that does not exist. A folder listing leaves those documents out. So your app cannot learn what else the person keeps.
- An **action** the grant leaves out answers `403` with a denial code, because your app already knows what it tried. An agent gets the same refusal as a tool error with an approval link for the person.

Because the grant is read here, at the moment of the request, a change the person makes in Hypersona applies to the very next request, with the token your app already holds. [Grants and consent](../grants/) explains what a grant holds.

## A write is versioned, checked and indexed in one transaction

A read ends once the grant allows it. A write goes on, into one database transaction, with the document locked so no other write to it can run in between. Inside it, the version comes first:

- **The version check.** If the request carries the version it read (`If-Match` over LWS, which the SDK sends on every change; MCP's write tools require it), the server compares it with the version stored now. When another client wrote in between, the answer is `412 Precondition Failed` and nothing is stored, whatever else is wrong with the write. The SDK then reads the newer version and merges.
- **The shape check.** If the document declares a shape, the server checks the state that would be stored against it. A document that breaks it answers `422` with the list of what failed, field by field, and the transaction rolls back: nothing is stored, not even part of it.
- **The grant, once more.** The server checks that the grant lets your app create or change every kind the stored document holds. A kind it does not cover answers `403`, and nothing is stored.
- **The index.** The server records which kinds the document holds, in the same transaction. So a search by kind finds the document as soon as the write has answered, and never finds one that was rolled back.

When all of that holds, the transaction commits and the answer carries the new version as an `ETag`. A create answers `201` with the document's address in `Location`.

## Other clients hear about a write only after it commits

Once the write has committed, the server tells everyone else who is listening: apps that subscribed to LWS notifications, such as the SDK's sync, and agents on the MCP listen stream. A write that was refused or rolled back announces nothing, so a client never reacts to a change that did not happen.

This is how the [Quickstart](../../start/quickstart/)'s To-do app keeps its list live. When the person ticks a to-do in Folio Tasks, Folio's write passes these steps and commits, and the To-do app's sync hears about it and redraws.

Every status code and denial code is on [Errors](../../reference/errors/), the addresses and headers on [LWS paths, verbs, and limits](../../reference/lws/), and the tools on [MCP tools](../../reference/mcp/).
