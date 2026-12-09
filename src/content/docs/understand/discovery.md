---
title: "Discovery"
description: "A client can find Hypersona's authorization server without an account. Finding out what a persona's store holds needs a credential and a grant."
mode: explanation
verified:
  commit: 34127fa9151c101c1bcbc07a1368da7e9d80cbc1
  evidence: "Ran against an instance of this commit with sign-in required (JDK 25, PostgreSQL 16, a stand-in identity provider in place of Google). The challenge, both metadata documents, the type index, and type search with a grant-limited token were exercised."
---

There are two things a client can discover, and they are deliberately different. Where to authorize is public. What a person's store contains is not.

```mermaid
flowchart LR
  client[Client] --> rejected[Request with a rejected token]
  rejected -->|401| meta[Protected resource metadata]
  meta --> server[Authorization server metadata]
  client --> index[Type index, with a token]
  index --> kinds[Kinds of documents the grant allows]
```

## Finding the authorization server is public

A request to storage or to `/mcp` that the server rejects comes back as HTTP 401 with the address of a metadata document. That document names the authorization server, and the authorization server publishes its endpoints. None of it needs an account, and none of it reveals anything about a person.

This lets a client be configured with one address, the resource it wants, and work out the rest. [Discover the authorization server](../../how-to/discover-the-authorization-server/) is the task.

## Finding documents needs a credential

The type index lists the kinds of document in a persona's store. Type search returns the documents of a kind. Both need a credential for that persona.

For a client with a grant:

- The class of a shape the grant names is listed.
- With discover on the grant, other types are listed too, without their documents. Kinds marked sensitive stay hidden.
- A search names a shape the grant gives, or the class of one. It returns only documents of the shapes the grant lets the client read. A search by any other type finds nothing.

So a client can ask "are there to-dos here?" without being able to read anything else.

## What discovery is not

Reading a metadata document does not sign anyone in and does not admit a client. Listing a type is not reading its documents. Access is always the [grant](../../understand/grants/).
