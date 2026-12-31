---
title: "Show choices and use shared instances"
description: "Show the label and meaning of a choice in the person's language, and offer the things a package publishes, such as the four statuses a to-do list starts with."
mode: how-to
verified:
  commit: 2bef45ffef739e03ce16b0595233c8b3a8716c7d
  evidence: "Ran on 31 Dec 2026 against shapehub.org (production, app 8.8.0): both functions on this page, over the choices of StatusGroup and the four starting statuses, with todo@1, which led to 1.6.0; the tables and values shown are what they gave. A GET on the files from another origin answered with access-control-allow-origin. That a to-do may link to a starting status, and that a link to a to-do in that place is refused, ran in the server's TodoStatusesTest (todo16 cases) against a test server, not with an app's token on the hosted service."
---

A document holds a choice by its short name, such as `ActiveActionStatus`. People should read "In progress". The label, the meaning and the things a package publishes for everyone are in public files of the package, so your app needs no copy of its own and no grant to read them.

This page reads the to-do package at `todo@1`, which leads to the newest 1.x, so a better label or a new choice arrives by itself. Name one exact version instead when nothing may change under your app. The four starting statuses came with 1.6.0.

## Show the choices of a field

Each choice list has a file, `{version address}/{Name}.concepts.jsonld`, and the same as Turtle in `{Name}.concepts.ttl`. It is a SKOS concept scheme in expanded JSON-LD. This function turns it into options for a menu, in the order of the list:

```js
const SKOS = 'http://www.w3.org/2004/02/skos/core#'

async function choices(version, list, language = 'en') {
  const response = await fetch(`${version}/${list}.concepts.jsonld`)
  if (!response.ok) throw new Error(`No choice list ${list}: ${response.status}`)
  const nodes = await response.json()
  // The person's language, else English, else a text without a language, else the first.
  const text = (values = []) => (values.find((one) => one['@language'] === language)
    ?? values.find((one) => one['@language'] === 'en')
    ?? values.find((one) => !one['@language'])
    ?? values[0])?.['@value']
  return nodes.filter((node) => node['@type'].includes(`${SKOS}Concept`))
    .map((node) => ({
      id: node['@id'],
      name: node[`${SKOS}notation`][0]['@value'],
      label: text(node[`${SKOS}prefLabel`]),
      meaning: text(node[`${SKOS}definition`]),
      broader: node[`${SKOS}broader`]?.[0]['@id'],
    }))
}

const todo = 'https://shapehub.org/hypersona/todo@1'
const groups = await choices(todo, 'StatusGroup')
```

`groups` holds:

| `name` | `label` | `meaning` |
| --- | --- | --- |
| `PotentialActionStatus` | Not started | Nobody has started on it yet. |
| `ActiveActionStatus` | In progress | Someone is working on it. |
| `WaitingActionStatus` | Waiting | Started, and waiting on someone or something else before it can go on. |
| `CompletedActionStatus` | Done | It is done. |

Show the `label`, and write the `name` in the document: `statusGroup: 'ActiveActionStatus'`. A choice without a label gives its name as the label. `broader` is the address of the wider choice it falls under, when it has one.

## Offer what the package publishes

A package can publish [shared instances](../../shapes/package-terms/#shared-instances): things with fields of their own that every document may link to. The to-do package publishes four, the statuses every list starts with. The file `{version address}/{Name}.instances.jsonld` holds the instances of one shape:

```js
const response = await fetch(`${todo}/StartingStatus.instances.jsonld`)
const nodes = await response.json()
const value = (node, path) => node[path]?.[0]['@value'] ?? node[path]?.[0]['@id']
const statuses = nodes.map((node) => ({
  id: node['@id'],
  name: value(node, 'https://schema.org/name'),
  color: value(node, 'https://schema.org/color'),
  position: Number(value(node, 'https://schema.org/position')),
})).sort((a, b) => a.position - b.position)
```

`statuses` holds:

| `id` | `name` | `color` | `position` |
| --- | --- | --- | --- |
| `https://hypersona.org/shapehub/todo#not-started` | Not started | `#d44c47` | 0 |
| `https://hypersona.org/shapehub/todo#in-progress` | In progress | `#0b6e99` | 1 |
| `https://hypersona.org/shapehub/todo#waiting` | Waiting | `#b58a00` | 2 |
| `https://hypersona.org/shapehub/todo#done` | Done | `#0f7b6c` | 3 |

The keys are the full addresses of the fields. The shape's context, `{Name}.context.jsonld`, says which address each field has.

## Link to an instance

Write the `id` of the instance as the link, and nothing of what it holds:

```js
await todos.create({
  name: 'Pay rent',
  actionStatus: 'PotentialActionStatus',
  statusGroup: 'ActiveActionStatus',
  status: 'https://hypersona.org/shapehub/todo#in-progress',
  dateCreated: new Date().toISOString(),
})
```

`todos` is the collection of [Read and write typed data](../read-and-write/#with-the-sdk). Keep the address exactly as the file gives it: other apps compare it to find the same status.

- **Store the address, not a copy.** The address has no version, so the link holds in every later version of the package.
- **Expect a link you do not know.** A person can make statuses of their own, and a later version can bring new instances. When `status` is not one of the four, read `statusGroup`: it says which of the four places the to-do is in.
- **Check the address yourself.** Hypersona does not check that an instance exists when a document links to it.

## Related

- [The terms of a choice list and of shared instances](../../shapes/package-terms/#on-a-choice-list), to publish your own.
- [Hypersona's own kinds](../../shapes/hypersona-kinds/), with every kind of the to-do package.
