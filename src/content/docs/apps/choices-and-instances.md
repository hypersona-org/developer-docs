---
title: "Show choices and use shared instances"
description: "Show the label and meaning of a choice in the person's language, and offer the things a package publishes, such as the four statuses a to-do list starts with."
mode: how-to
verified:
  commit: 2bef45ffef739e03ce16b0595233c8b3a8716c7d
  evidence: "Ran on 31 Dec 2026 against shapehub.org (production, app 8.8.0): npx hypersona add todo with SDK 0.18.2, and with its binding of todo 1.6.0 the code of this page, over the choices of StatusGroup and the four starting statuses; the tables show what it gave, and todo@1 led to 1.6.0. The write ran there with a stand-in for the collection, which shows the document and stores nothing. The choice of a language ran over made-up labels in English and Dutch, with nl, nl-BE, NL-be and fr. A GET on the files from another origin answered with access-control-allow-origin. Ran the same day by a reviewer on a local server of 8.8.0: a choice that came in 1.1.0 is stored when the write names 1.1.0 and refused with 422 when it names 1.0.0; a to-do whose status and statusGroup disagree is stored, and so is a link to an instance that does not exist. That a to-do may link to a starting status, and that a link to a to-do in that place is refused, ran in the server's TodoStatusesTest. Not run with an app's token on the hosted service. 1 Jan 2027: todoShape of SDK 0.20.0 names 1.6.0 and has status and statusGroup (ran, the package from npm). On 2 Jan 2027 npx hypersona add todo with SDK 0.22.0 ran against shapehub.org and wrote the binding of 1.7.0; the shape inside that SDK is 1.6.0 (read in the package)."
---

A document holds a choice by its short name, such as `ActiveActionStatus`. People should read "In progress". The label, the meaning and the things a package publishes for everyone are in public files of the package, so your app needs no copy of its own and no grant to read them.

Hypersona's own lists have English labels only today. A package of another developer can have more languages.

## Before you start

- An app that connects with the SDK, as in [Connect with Hypersona](../connect/).
- The binding of the kind it writes. `npx hypersona add todo` writes `src/kinds/Todo.ts` for the example, at the newest version. The to-do shape inside the SDK, `@hypersona-org/sdk/todo`, is 1.6.0 since SDK 0.20.0. That is enough for the example: 1.7.0 changes nothing about a status. In an older SDK it is 1.0.0 and has none of these statuses.

## Show the choices of a field

Each choice list has a file, `{version address}/{Name}.concepts.jsonld`, and the same as Turtle in `{Name}.concepts.ttl`. It is a SKOS concept scheme in expanded JSON-LD. This function turns it into options for a menu, in the order of the list:

```js
import { todoShape } from './kinds/Todo.js'

const SKOS = 'http://www.w3.org/2004/02/skos/core#'

async function choices(version, list, language = 'en') {
  const response = await fetch(`${version}/${list}.concepts.jsonld`)
  if (!response.ok) throw new Error(`No choice list ${list}: ${response.status}`)
  const nodes = await response.json()
  // The person's language, first with its region, else English, else a text without a language, else the first.
  const wanted = [language, language.split('-')[0], 'en'].map((tag) => tag.toLowerCase())
  const text = (values = []) => {
    const said = (tag) => values.find((one) => one['@language']?.toLowerCase() === tag)
    return (said(wanted[0]) ?? said(wanted[1]) ?? said(wanted[2])
      ?? values.find((one) => !one['@language']) ?? values[0])?.['@value']
  }
  return nodes.filter((node) => node['@type'].includes(`${SKOS}Concept`))
    .map((node) => ({
      id: node['@id'],
      name: node[`${SKOS}notation`][0]['@value'],
      label: text(node[`${SKOS}prefLabel`]),
      meaning: text(node[`${SKOS}definition`]),
      broader: node[`${SKOS}broader`]?.[0]['@id'],
    }))
}

// The version your app writes with: its address is the shape's, up to the #.
const version = todoShape.iri.split('#')[0]
const groups = await choices(version, 'StatusGroup', navigator.language)
```

`groups` holds:

| `name` | `label` | `meaning` |
| --- | --- | --- |
| `PotentialActionStatus` | Not started | Nobody has started on it yet. |
| `ActiveActionStatus` | In progress | Someone is working on it. |
| `WaitingActionStatus` | Waiting | Started, and waiting on someone or something else before it can go on. |
| `CompletedActionStatus` | Done | It is done. |

Show the `label`, and write the `name` in the document: `statusGroup: 'ActiveActionStatus'`. A choice without a label gives its name as the label. `broader` is the address of the wider choice it falls under, when it has one.

- **A menu reads the version your app writes with.** A write is checked against that version, so a choice that came later is refused with `422`.
- **A label of a document from another app can come from the newest version.** That app may write with a later version than yours. `https://shapehub.org/hypersona/todo@1` leads to the newest 1.x.

## Offer what the package publishes

A package can publish [shared instances](../../shapes/package-terms/#shared-instances): things with fields of their own that every document may link to. The to-do package publishes four since 1.6.0, the statuses every list starts with. The file `{version address}/{Name}.instances.jsonld` holds the instances of one shape:

```js
const response = await fetch(`${version}/StartingStatus.instances.jsonld`)
const nodes = await response.json()
const value = (node, path) => node[path]?.[0]['@value'] ?? node[path]?.[0]['@id']
const statuses = nodes.map((node) => ({
  id: node['@id'],
  name: value(node, 'https://schema.org/name'),
  color: value(node, 'https://schema.org/color'),
  position: Number(value(node, 'https://schema.org/position')),
  group: groups.find((one) => one.id === value(node, 'https://hypersona.org/ns/todo#statusGroup'))?.name,
})).sort((a, b) => a.position - b.position)
```

`statuses` holds:

| `id` | `name` | `color` | `position` | `group` |
| --- | --- | --- | --- | --- |
| `https://hypersona.org/shapehub/todo#not-started` | Not started | `#d44c47` | 0 | `PotentialActionStatus` |
| `https://hypersona.org/shapehub/todo#in-progress` | In progress | `#0b6e99` | 1 | `ActiveActionStatus` |
| `https://hypersona.org/shapehub/todo#waiting` | Waiting | `#b58a00` | 2 | `WaitingActionStatus` |
| `https://hypersona.org/shapehub/todo#done` | Done | `#0f7b6c` | 3 | `CompletedActionStatus` |

`group` is the choice of `StatusGroup` that belongs to the status: the file has its address, and `groups` its name. The keys in the file are the full addresses of the fields. The shape's context, `{Name}.context.jsonld`, says which address each field has.

## Link to an instance

Write the `id` of the instance as the link, and nothing of what it holds. For a to-do, two more fields say where it stands, for apps that do not follow the link. Write all three together:

```js
const place = (status) => ({
  status: status.id,
  statusGroup: status.group,
  actionStatus: status.group === 'CompletedActionStatus' ? 'CompletedActionStatus' : 'PotentialActionStatus',
})

const inProgress = statuses.find((one) => one.group === 'ActiveActionStatus')
await todos.create({ name: 'Pay rent', dateCreated: new Date().toISOString(), ...place(inProgress) })
```

`actionStatus` says only whether the to-do is done: `CompletedActionStatus` exactly when `statusGroup` is, and `PotentialActionStatus` otherwise. Hypersona does not check that the three agree. A to-do that links to Done with the other two still on `PotentialActionStatus` is stored, and other apps show it as not done.

`todos` is the collection that `shape(todoShape)` gives, as in [Read and write typed data](../read-and-write/#with-the-sdk). Keep the address exactly as the file gives it: other apps compare it to find the same status.

- **Store the address, not a copy.** The address has no version, so the link holds in every later 1.x. A new major version may take an instance out.
- **Expect a link you do not know.** A person can make statuses of their own, and a later version can bring new instances. When `status` is not one of the four, read `statusGroup`. A to-do of a simpler app has none: then `actionStatus` says whether it is done.
- **Check the address yourself.** Hypersona stores a link to an instance that does not exist. It does refuse a link to something of another kind, such as a to-do in the place of a status, with `422`, when your app writes with 1.6.0 or later.

## Related

- [The terms of a choice list and of shared instances](../../shapes/package-terms/#on-a-choice-list), to publish your own.
- [Hypersona's own kinds](../../shapes/hypersona-kinds/), with every kind of the to-do package.
