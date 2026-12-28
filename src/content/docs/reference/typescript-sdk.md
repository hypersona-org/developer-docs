---
title: TypeScript SDK
description: What you can call from @hypersona-org/sdk on npm, how it works offline, the shape features typegen reads, and what it refuses.
mode: reference
verified:
  commit: 012919155e7c15ff5060111e255ff645ce651d0a
  evidence: Read packages/sdk/src. The container refusal is the client test against the fixture server. The Connect button, the denial codes on LwsError and credentials omit ran in the package's own tests (test/connect.test.ts, test/lws.test.ts) on THU-313. The persona option, start options, persona-changed and the Connect persona attribute ran in test/oauth.test.ts and test/connect.test.ts against the fake OP on THU-421. On 24 Nov 2026 `npm install @hypersona-org/sdk` into an empty folder installed 0.1.0 from npm (dist-tag latest), with `dist/`, `assets/` and `skill/`, and `import('@hypersona-org/sdk')` loaded its exports in Node (ran). The other snippets were not executed. On 1 Dec 2026 the offline sync and shape feature sections moved here from the package README (read in code, packages/sdk/src/sync.ts, files.ts, typegen.ts). The feature table is SHAPE-FEATURES.md from the installed SDK package (rendered there from its test/shape-features.ts); this site's test/site-config.test.ts fails when this copy drifts (ran, 14 Dec 2026, SDK 0.10.1). Updated 2 Dec 2026, the per-device row key was read in src/sync.ts at 2dd21956, not run. On 6 Dec 2026 the command line's output changed to a first line with a mark, details under it and a Next line (THU-931), and that format ran in shapes-cli.test.ts, project-cli.test.ts and term.test.ts, and against app.hypersona.org for init, search, add, update and pull; the example lines on this page are written in that format, not captured from the hosted service. On 21 Dec 2026, for SDK 0.13.0, four rules were added that ran in the SDK's own tests on the commits that release holds, namely contexts only from allowed origins (THU-841, test/data-loss.test.ts), `generate.folder` inside the manifest's folder (THU-844, test/manifest.test.ts), every problem code on LwsError and no retry of 501, 505 and 507 (THU-842, test/lws.test.ts and test/sync.test.ts), and disconnect revoking the tokens (THU-820, test/oauth.test.ts, against the fake OP). The line under the Connect button (THU-952) ran on 21 Dec 2026 in Chromium with SDK 0.13.0, in the To-do and cookbook demos on an address that is not registered, against a stand-in answer without a cross-origin header. An outbox in every tab (THU-1217) ran on 22 Dec 2026 in the SDK tests (test/sync.test.ts) and in Chromium with two tabs against the fixture server. Rows shown during a first load (THU-1209), rows shown while a write waits (THU-1221) and the last `onStatus` call (THU-1212) ran on 22 Dec 2026 in the SDK tests. All of these ran again at tag v0.14.0 on 22 Dec 2026 (679 tests), and the package npm serves has the checksum of the one packed from that tag. On 22 Dec 2026 the default address of check, publish, release and status, and the refusal when the manifest names another service, ran in shapes-cli.test.ts on the branch that adds them (THU-1235), not against the hosted service. On 23 Dec 2026, with SDK 0.14.1 from npm, `hypersona status` without a base or a key asked for a key made at app.hypersona.org (ran). Reading a choice of an earlier version (THU-1241) and taking the copy and waiting writes along to a newer version (THU-1239) ran in the SDK tests that release holds (test/sync.test.ts, test/shape-iri.test.ts), not against the hosted service. Choices in a file's details (THU-1210) ran on 22 Dec 2026 in the SDK tests (test/files-sync.test.ts, the Memory binding against the fixture server), and so did writing only the details that changed and refusing a value Turtle cannot carry. Refused writes and conflicts kept after a reload and `failures()` (THU-848) ran on 23 Dec 2026 in the SDK tests (test/refused.test.ts, commit 227d285), not in a browser. On 23 Dec 2026 a choice the binding does not know, read as its address and written back unchanged, ran in the SDK tests (742 tests, THU-478) and against a local 8.4.0 server with todo 1.5.0. On 26 Dec 2026 a storage as login_hint ran in Chromium with SDK 0.15.0 in Folio and in Chronicle, against service version 8.5.0, for an account with two personas, and after the session ended, Connect again led back to the persona that was in use. Updated 26 Dec 2026 for the switch to one identifier per person (HYPERSONA_OP_SUBJECT=person, THU-384), merge and release only once it is on in production. The fields subject, storage and name, findStorage and previousStorage were read in the source of SDK 0.15.0 (Connection, OAuthSession, PersonaChangedDetail). Updated 27 Dec 2026 for ServiceSession and whileAway (hypersona-org/sdk pull request 88), which ran in the SDK tests (test/service.test.ts, test/oauth.test.ts) and against a local server at version 8.5.0. The section on repeating events was added on 27 Dec 2026 for SDK 0.17.0 (hypersona-org/sdk pull request 89). What it says ran in the SDK tests (test/recurrence.test.ts, 940 tests in all), and rules with a time of day were compared with python-dateutil. It ran in Chronicle against its test fixture, not against the hosted service. Merge only once calendar 1.1.0 (service version 8.6.0) is live. One stream for all syncs of a client (THU-1325, hypersona-org/sdk pull request 94) ran on 27 Dec 2026 in the SDK tests (test/one-stream.test.ts, against the fixture server) and in Chromium with Folio on two devices against a local server. Changes shown at once in the other tabs (THU-1329, hypersona-org/sdk pull request 97) ran on 27 Dec 2026 the same two ways. What happens to the rest of a refused batch (THU-1334, THU-1344) and to a row that was removed here and changed elsewhere (THU-1338) ran on 27 and 28 Dec 2026 in the SDK tests of the commits SDK 0.17.1 holds (test/refused.test.ts, hypersona-org/sdk pull requests 99, 100 and 102), not in a browser. Several personas (THU-1259, hypersona-org/sdk pull request 107) ran on 28 Dec 2026 in the SDK tests (test/personas.test.ts, test/two-personas.test.ts, test/oauth.test.ts) and in Chromium against a local server of v8.7.0, with one persona for each approval as in production and with several at once. One persona for each approval ran again on 29 Dec 2026 with SDK 0.18.1 from npm against a local server of v8.7.1. What `retry` does with a newer change of the same row, and with a new row that turns out to be stored, ran on 29 and 30 Dec 2026 in the SDK tests of the commits SDK 0.18.2 holds (THU-1369, THU-1340, THU-1372, test/refused.test.ts, hypersona-org/sdk pull requests 121, 122 and 123); the new row ran in Chromium against a local server of v8.7.1 too. On 31 Dec 2026 with SDK 0.19.0, OAuthError.description and the sentence of the Connect button ran with the published package against a stand-in server; the order of the first load and what retry does with the writes that were not sent were read in src/sync.ts and src/lws.ts at v0.19.0, and ran in the package's own tests. 1 Jan 2027, SDK 0.20.0 from npm, the values in Names, headers and folders, the exports of the Connect button, resourceMetadataFromChallenge, shareOutcome with a right and a wrong state, and the version of todoShape ran in Node; authorsOf ran on headers without links only; findOrCreateContainer, inParallel, shareRequest, findHandle, verifyOpenIdNonce and ContextNotAllowedError were read in code at v0.20.0.
  generated: no. Signatures beside this page are generated at build time by TypeDoc 0.28.20 and starlight-typedoc 0.23.2.
---

`@hypersona-org/sdk` is the TypeScript client for Hypersona, on npm under the Apache-2.0 licence. It reads and writes typed documents in a persona's store, keeps an offline copy on the device, generates TypeScript bindings from ShapeHub, and runs the OAuth flow behind the Connect with Hypersona button. It does not decide a grant and does not open a consent page: the server does both.

```shell
npm install @hypersona-org/sdk
```

The [TypeScript API](../../reference/api/) lists the signatures of every entry except `@hypersona-org/sdk/sync`, which [Work offline](#work-offline) describes. This page says what the calls do.

## Create a client

```js
import { createClient } from '@hypersona-org/sdk'
import { todoShape } from '@hypersona-org/sdk/todo'

const todos = await createClient({ storage, auth: session }).shape(todoShape)
```

`createClient` takes the persona's storage in one of two forms. Give one form, not both, or it throws a `TypeError`.

| Form | When to use it |
| --- | --- |
| `{ storage, fetch?, auth? }` | The usual case. `storage` is the address `session.connection()` gives, `{base}/p/{persona}/storage`, and the client reads `base` and `persona` from it. |
| `{ base, persona, fetch?, auth? }` | When you already hold the two parts. |

The client reads a JSON-LD `@context` only from the server's own origin (a ShapeHub address included) and `https://hypersona.org`. A document that names a context anywhere else is not fetched, and a context that answers with a redirect is not followed, so a document another app or agent stored cannot make your page call a host of its choosing. Pass `contextOrigins`, such as `['https://schema.org']`, to read contexts from more origins. Each entry is an absolute `https` URL, or `createClient` throws a `TypeError`. A context at `https://shapehub.org` is read from a Hypersona server instead. The packages under `hypersona/` come from the server the client talks to, and every other developer's from `https://app.hypersona.org`, so a client of a test server reads those only when `contextOrigins` lists `https://app.hypersona.org`. Listing `https://shapehub.org` changes nothing.

`auth` is a `TokenSource`, such as an `OAuthSession`. `bearerFetch` sends its token as `Authorization: Bearer` on requests to `base` only, and replaces any `Authorization` header the caller set. Without `auth` the SDK sends no token of its own. Requests use `credentials: 'omit'`, so the browser's cookies for the service are never sent: the token is the only credential.

## Collections

`client.shape(binding, options?)` returns a collection of one shape's documents. It loads the shape from `{base}/shapes`, reads the storage description, and opens the shape's **home folder**: the container the server records for the shape, which agents use too.

- The SDK asks `{base}/p/{persona}/types/homes` for the home. Creates go into it.
- With no home yet, the first create asks the server to make one. That needs create on the shape. Without it, the SDK uses the titled folder below. Create on `https://www.w3.org/ns/lws#Container` alone is refused, and no document is stored.
- A folder the app made before homes existed, found once by its `container` title (default: the kind's plural, or the shape name plus `s`), is still read, with its folders, and listed in `also`. It never becomes the home.

With `remember` set to a store such as `localStorage`, `shape()` keeps the context, container and type search addresses it found, keyed by server, persona, shape and container title, and sends no request the next time. It keeps no documents. When a remembered container is gone, a read answers `404`: call `forget()` on the collection, then `shape()` again.

| Method | What it does |
| --- | --- |
| `list()` | Reads the members, up to six at a time. Skips a member with no node of the shape's class. Rejects with `ShapeMismatchError` when a member of that class fails the binding; the stored document is not rewritten to fit. |
| `read(key)` | Reads one document. |
| `create(data)` | Stores a new document in the home. |
| `update(key, data)` | Writes the document under the binding's shape version. A document saved under an older version with the same major moves to the binding's version and is checked against it. A choice from a list, such as a status, that was saved under an older version of its package is read as the same choice, and written under the binding's version too. A choice the binding does not know is written back as it was. |
| `remove(key)` | Deletes the document. |
| `metadata(key)` | Reads the document's metadata. |
| `in(container)` | The same shape in another container: `create` writes there and `list` reads only that container's members. |
| `search` | The persona's type search address, on a collection from `client.shape`. |

The client also works with folders directly:

| Call | What it does |
| --- | --- |
| `client.containers(parent)` | Lists the containers in `parent`, each with its `dcterms:title` when it has one. |
| `client.createContainer(parent, title)` | Creates a titled container. |
| `client.contents(parent)` | Reads one listing and returns both the titled containers and the other members. |

### What `list` skips and what `update` keeps

`list()` skips a member it cannot use as this shape, and calls `skipped(resource, error)` for each when you pass `list({ skipped })`:

| Skipped member | `code` |
| --- | --- |
| A document of another kind, or a file that is not RDF (Markdown, images, JSON) | `not-this-shape` |
| A document that cannot be parsed now, such as broken JSON-LD, one whose `@context` on another site does not load, or one whose `@context` is on an origin the client does not read contexts from | `unreadable` |

Sync keeps a row it already holds when its document turns `unreadable`, and reads it again later, so a passing failure never removes a row. A context on the Hypersona server that fails to load for another reason than being absent (offline, a server error) rejects the call instead, so a passing outage never shows an empty list.

A member of the shape's class that is invalid, such as one missing a required value or with text where a choice from a list belongs, makes `list()` reject with `ShapeMismatchError`, as `read()` does. Stored data is never silently dropped.

A choice the binding does not know, such as a status that a newer version of the package added, is no error. The item is read with the full address of that choice as its value, although the generated type lists the short names only. `update` writes it back unchanged, and offline sync keeps the row. Show such an item with the last part of the address, after `#` or `/`:

```js
const labels = { PotentialActionStatus: 'To do', CompletedActionStatus: 'Done' }
const label = labels[todo.actionStatus] ?? todo.actionStatus.split(/[#/]/).pop()
```

To get the new choices, run `npx hypersona update`, which moves the package to its newest version in your range and writes its bindings again.

What a document holds beyond the shape stays. `read` puts it in the entity's `rest`, and `update` writes it back: the node's other properties and types, what nested nodes hold beyond the shape, and every other node the document describes, such as a person a to-do points to. Those other nodes are written as JSON-LD 1.1 included nodes (`@included`). When a document holds more than one node of the shape's class, the SDK reads the one that is the resource itself, or else the first, and keeps the others as they are. An update always writes JSON-LD, so a Turtle document is stored as JSON-LD afterwards, with the same statements.

## Speak LWS directly

`Lws` is the protocol client underneath, for code that needs plain LWS requests. A non-OK response becomes `LwsError`.

| Method | Request |
| --- | --- |
| `storage` | The storage description, as `application/cid`. |
| `list` | A container listing. |
| `search` | `POST` with `Content-Type: application/lws-query+json`. Groups under one key are ANDed; a group given as an array matches any of its terms, so `{ conformsTo: [[a, b]] }` finds what conforms to `a` or `b`. |
| `changed`, `read`, `readIfChanged`, `describedBy` | Reads, with or without a check for change, and the metadata link. |
| `createContainer`, `create`, `replace`, `remove` | Writes. |

`list`, `search` and the subscription calls ask for `application/ld+json; profile="https://www.w3.org/ns/lws/v1"`, the LWS media type since the drafts of 23 Nov 2026. A member's `format` is the first `format` in its `representations`. From a server on the earlier drafts the SDK also reads `application/lws+json`, `application/lws+cid`, and `format` on the member.

### Names, headers and folders

These are small functions the client uses itself. Each also works on its own.

| Function | What it gives |
| --- | --- |
| `kindOf(iri)` | The kind a version belongs to: `todo@1.6.0#Todo` gives `todo@1#Todo`. |
| `atForm(iri)`, `slashForm(iri)` | The same shape address in the `@` spelling, or in the older slash spelling. |
| `atShapeHub(iri)` | The address on ShapeHub, for a package or shape named by the address it is registered under. |
| `registered(iri)` | The other way: the address a package or shape is registered under. Use it to compare, never to rewrite a document. |
| `shapeHubOf(service)` | ShapeHub's address for a server: `https://shapehub.org` for `https://app.hypersona.org`, `{service}/shapes` for any other. |
| `links(headers, rel)`, `linkWith(header, rel)` | Every target of a `Link` relation in a response's headers, or the one in a single header. `APPROVAL_RELATION` is the relation that names the page where the person answers a request. |
| `authorsOf(headers)` | Who made and last changed a document, from a response's links. |
| `findOrCreateContainer(lws, root, title, loadContext)` | The address of the folder with that title. It is made when there is none. |
| `inParallel(items, map)` | Runs `map` on every item, at most six at a time, and keeps the order. |

[Versions](../../shapes/versions/) explains the two spellings, with `sameVersion`, `samePackage` and `compatibleWith` to compare them.

For sharing, `findHandle(handle, { issuer })` looks a person up, as [Share with other people](../../apps/share/) shows. `handleParts` splits a typed handle into name and domain, and `handleDomain` gives the domain handles have on a server. `shareRequest` builds the request that `client.share` posts, and `shareOutcome` reads the address the person comes back on. It throws a `TypeError` when the `state` or the issuer is not the one you expect.

## Validate and generate types

`compileValidator(schema)` checks a document against a JSON Schema and returns a list of problems. An empty list means the schema accepted the JSON, not that the server will accept the write.

`hypersona-typegen` writes a TypeScript module for one shape, through `generateShapeModule`. The module's types describe the JSON only. Most apps use `hypersona pull` with [the app manifest](#the-app-manifest) instead.

| Flag | Meaning |
| --- | --- |
| `--schema`, `--context` | The shape's JSON Schema and JSON-LD context from ShapeHub. Required. |
| `--slug`, `--version`, `--iri` | The package, its version and the shape IRI. Required. |
| `--out` | The file to write. Required. |
| `--import` | The module the file imports `ShapeBinding` from. An app passes `@hypersona-org/sdk`. Optional. |
| `--concepts` | Optional. |

A `minLength` on a plain string is copied onto the binding, and `create` and `update` refuse a shorter value with `ClientViolationError` before anything is sent. `@hypersona-org/sdk/todo` exports the binding for the newest `todo` 1.x at the time the SDK was released: 1.6.0 in SDK 0.20.0, with `status`, `statusGroup`, `due` and `tags`. Its `todoShape.iri` names that exact version, so it can change with an SDK update. Ask for access with the range `https://shapehub.org/hypersona/todo@1#Todo`, which stays the same. To choose the version yourself, add the shape with `npx hypersona add todo`.

## The app manifest

`hypersona.json` describes an app's kinds in three parts. Its JSON Schema, for editors, is at `https://hypersona.org/schemas/hypersona.json/v1.json`.

| Field | Meaning |
| --- | --- |
| `manifestVersion` | `1`. A field version 1 does not know is refused. |
| `developer` | The developer name the package is published under. `check` and `publish` stop when the publish credential publishes under another. |
| `publish` | The one package the app owns: `name`, `version`, optional `title`, `description` and `icon`, the Turtle `files`, and `"address": "shapehub"`, which names the package at `https://shapehub.org/{developer}/{name}`. `init --publish` writes it for a new package. A package first published without it keeps `{base}/shapes/{developer}/{name}`: never add it to a published package. |
| `dependencies` | The packages the app reuses, by short name. Either a package and a range, `{"package": "https://shapehub.org/hypersona/todo", "version": "^1.5.0"}`, which `hypersona.lock.json` pins to one version, or the address of one version, such as `https://shapehub.org/hypersona/todo@1.5.0`. Never published. |
| `generate` | `kinds`, each binding file name with its kind written `package/Kind`, and an optional `folder` (default `src/kinds`). The folder is inside the manifest's folder: written relative, with `/`, and without a `..` segment. Any other folder is refused, since `pull` writes there what a package from anyone describes. |
| `service` | The Hypersona `pull` reads shared kinds from. Default `{base}`. |

## The `hypersona` command line

The SDK installs a `hypersona` command. `npx hypersona help <command>` explains one command. `hypersona shapes <command>` is the older spelling and still works.

### Start, find and add

```sh
npx hypersona init                       # writes hypersona.json, never overwrites; asks in a terminal without flags
npx hypersona init --publish pantry      # also starts a package of your own in shapes/pantry.ttl
npx hypersona search recipe              # packages whose name, title, description or kinds match
npx hypersona add todo                   # todo at ^ its newest version, every kind, then pull
npx hypersona add todo@^1.4 Todo         # a range, and only the kinds named
npx hypersona add acme/recipes --as food # a developer's package, under another short name
npx hypersona update                     # each range to the newest version it takes, then pull
```

- **Versions.** `add` reads a version as npm does: `1.4.0`, `^1.4`, `~1.4.2`, `1.x` or `latest` (the default, written as `^` and the newest version). `--exact` stores one version.
- **Addresses.** The full address of a version, or of a kind such as `https://shapehub.org/hypersona/todo@1.5.0#Todo`, adds that exact address, also for a draft or a version that waits for review. The CLI writes every address in the @ form; the older slash form, `todo/1.5.0#Todo`, still works and names the same version.
- **Names.** A kind whose name another package already uses gets the package's name in front, such as `RecipesTodo`.
- **Files.** A kind of file, such as a Note, gets no binding. `add` leaves it out and adds the kind of its details; you read and write the files with `fileCollection` ([Files of a kind](#files-of-a-kind)).
- **Service.** `search`, `add`, `update` and `pull` read `{base}` from `--base`, `HYPERSONA_BASE_URL` or `service` in the manifest. `search` lists what ShapeHub lists for everyone.

`hypersona.lock.json`, next to the manifest, holds the exact version each range resolved to. Commit it: `pull` uses the pinned versions until `update` moves them, and `pull --check` fails when a range is not pinned. `update todo@^2` sets a new range.

A grant covers every version of a kind with the same major version, and a search for a kind finds things saved under any of them. Another major version is another kind. So `add` and `update` warn when a dependency moves to another major version: people are asked to allow the new kinds, and things saved under the old major are not found under the new one.

### Build, publish and pull

| Command | What it does |
| --- | --- |
| `hypersona build` | Resolves the relative IRIs in the files under `publish` (such as `<#Task>` and `@prefix bd: <vocab#>`) against the version's address and adds the package node, so one set of files publishes to any Hypersona. |
| `hypersona check` | Sends the package to the service, which says whether it is fine and what changed against the version before, and stores nothing. Without a file it builds the package under `publish` first, as `build` does. |
| `hypersona publish --draft` | Saves the package as a draft at the address of its version. Only your own account can use it, and running it again replaces it. |
| `hypersona release` | Fixes the draft as the published version, which never changes. Takes the package and version under `publish`, or `--package` and `--version`. |
| `hypersona publish` | Publishes at once, and fixes a draft at that version with the package it sends. Builds the package as `check` does. |
| `hypersona status` | Says whether that version is a draft or published and whether Hypersona reviewed it, and prints the release command for a draft. Takes the same `--package` and `--version`, and the publish key to know your developer name. |
| `hypersona pull` | Writes a binding for each kind under `generate` from the schema and context ShapeHub serves. Sends no credential. `--check` writes nothing and exits 1 when a binding is not what ShapeHub serves. |

The version's address is `https://shapehub.org/{developer}/{name}/{version}` on the hosted service, and `{base}/shapes/{developer}/{name}/{version}` on another Hypersona or without `"address": "shapehub"`. `check`, `publish`, `release` and `status` send the publish key to `--base` or `HYPERSONA_BASE_URL`, or to `https://app.hypersona.org` when neither is given. A manifest whose `service` is another address stops them until you name one: the manifest never decides where the key goes.

### Output

Every answer starts with one line that says the outcome, with the time it took: `✓` worked, `✗` refused or failed, `!` worked with a warning. Under it come the files, kinds or findings, marked `+` added, `~` changed and `-` removed, then `Next:` with the usual next command. Results go to stdout, refusals and warnings to stderr. The exit code is 0 when fine, 1 when refused or failed, and 2 on wrong usage.

Text from the service, such as a refusal or a finding, is printed without control characters, so a service cannot move the cursor or retitle your terminal. The words are the same everywhere; where the command runs decides how they look:

| Where it runs | Look |
| --- | --- |
| A terminal | Colour, a badge on the first line, a spinner while it waits on the service, and `Docs:` with a link to the page for the step. `init` without flags asks for the package and developer name. |
| CI (`CI` or the variable of a known CI service), a pipe, a coding agent, or `--plain` | Plain marks, no spinner, no questions. Colour only where the output is a terminal. `Docs:` only after a failure. |
| `NO_COLOR`, `TERM=dumb` or `--no-color` | No colour. `FORCE_COLOR` turns it on where the output is not a terminal. |
| `--quiet` | Only what went wrong. |
| `--json` | One JSON object, also when it fails: `ok`, the command's fields, `messages`, `durationMs`, and `error` when it fails. `check`, `publish`, `release` and `status` add `package`, `version`, `address`, `status`, `errors`, `hints` and `changes`; `pull` adds `pulled` and `outdated`. |

## Work offline

`@hypersona-org/sdk/sync` keeps a copy of one shape on the device, so an app shows and changes data at once and the SDK stores the writes in the background. It is built on [TanStack DB](https://tanstack.com/db) and its offline transactions, which the app installs next to the SDK: `@tanstack/offline-transactions` 1.2.1 or later, and the one version of `@tanstack/db` this SDK asks for, 1.0.0-rc.1.10.

```js
import { createClient } from '@hypersona-org/sdk'
import { openSync } from '@hypersona-org/sdk/sync'
import { todoShape } from '@hypersona-org/sdk/todo'

const todos = openSync(createClient({ base, persona, auth: session }), todoShape, { container: 'To-dos' })
await todos.ready // the device copy, or else the first read
const row = todos.insert({ name: 'Water the plants', actionStatus: 'PotentialActionStatus', dateCreated: new Date().toISOString() })
todos.update(row.key, { actionStatus: 'CompletedActionStatus' }) // shown at once, stored in the background
```

### Rows and keys

`todos.rows` is a TanStack DB collection: read it with `useLiveQuery` or any other query. A row's `key` is its resource address, the same on every device.

On a device with no copy yet, rows show as they arrive, and `ready` resolves once all are there. Kinds arrive in the order you open them, so open first what your screen shows first. Draw `todos.rows` from the start, and wait for `ready` only where the app needs every row, such as a count.

A row added on this device has a `urn:uuid:` key until the server has stored it and no other change is being sent, and its resource address after. Every method that takes a key still accepts the `urn:uuid:`, and `currentKey(key)` gives the key the row has now. So an app that keeps a key, in a URL for example, looks the row up with `rows.get(todos.currentKey(key))`. Folders made on this device move from a `urn:uuid:` to their container address the same way.

### Writes

- Writes wait in an outbox (IndexedDB, else localStorage) while the device is offline or the server is busy, and are retried with backoff. Every tab keeps and sends its own. When a tab closes with writes left, another open tab sends them, or the app does when it opens again. Where the browser has no Web Locks or no storage, a tab that cannot keep a write marks its row `failed`, and `retry(key)` sends it again.
- When an update of your app moves it to a newer version of the kind with the same major, `openSync` takes along the device copy and the writes that still wait. A tab that still runs the old version keeps its own writes and sends them itself. What is left in it when it closes goes along the next time the app opens.
- A create carries an `Idempotency-Key`, so a retry after a lost answer never stores a second document. A change carries `If-Match`.
- `batch(() => { ... })` makes the inserts, changes and removes inside it one write, stored in order. A write refused for good stops the ones after it: those are not sent, their rows go back to what is stored, and `retry` sends them too ([Conflicts and refusals](#conflicts-and-refusals)). To move a row to another folder, insert the copy and remove the original in one batch: the original is never deleted while the copy is not stored.
- `status(key)` is `synced`, `saving`, `waiting`, `failed` or `conflict`, and `onStatus` tells the app when one changes. For a line such as "2 changes waiting", read `pending()` in an `onStatus` listener: the last call reads 0. While a write waits, what other apps store still shows; a row with the same values as the waiting one shows once the write is over.

### Conflicts and refusals

When someone else changed the same document, the SDK merges per property. When both sides changed the same property, the stored value stays and the row is marked `conflict`. `conflict(key)` gives this device's values next to the stored ones; `useMine(key)` writes this device's value after all, and `onConflict` can decide instead. A row that was removed on this device while someone else changed it comes back with their change, also as a `conflict`, with `kind: 'delete'`: `useMine(key)` removes it after all. That conflict goes away by itself when someone else deletes the row too.

A write the server refuses for good is `failed`. `failure(key)` gives the server's `detail` and `status` and the row as it was `wanted`; `retry(key)` sends it again and `dismiss(key)` forgets it.

When a write in a `batch` is refused, the ones after it are not sent. `notSent` on the failure lists them, so the app can say what is still to come. `retry(key)` sends the refused write and then those, and `dismiss(key)` forgets them all. Of those, a property that the person set in a newer change keeps the newer value. When someone else has changed one of those rows since, what only the person changed is stored, and a property that both changed is a `conflict` with the person's value in `mine`. A removal of such a row is a `conflict` too, and a change of a row that was deleted elsewhere is `failed`. A new change to the refused row takes the place of the refused write and drops the rest. A later change to that row that waited already is sent with the refused change in it, and once it is stored, the rest is sent as well.

Refused writes and conflicts stay on the device until the person decides, also after a reload, and every open tab of the app shows them. A refused new row is in no row after a reload, so list `failures()` when the app opens and in an `onStatus` listener. It gives every refused write, each with its `key`; a refused folder has `wantedFolder` in place of `wanted`. There is no limit on how many are kept, so give the person a way to retry or dismiss each one.

A refused new row may be stored after all, because the answer got lost or another tab stored it. `retry(key)` doesn't store it a second time for as long as the server keeps its idempotency key, which is a day: what the person changed since is stored on that row. If the row was removed on the server since, `retry(key)` stores it again.

### Changes from other apps and devices

Changes made elsewhere arrive as they happen, and the server sends only what the grant may read.

- **Event stream.** When the storage offers an LWS event stream, `openSync` subscribes (`EventStreamSubscription`, on the home container, or on the whole storage when it has a type search, which also finds rows elsewhere). It reads what changed a moment after each event, and opens the stream again when it ends. A change to a row it holds is read alone, with `If-None-Match`; anything else reads the home. `live` is true while a stream is open; `live: false` turns streaming off.
- **One stream per app.** A browser opens only a few connections to a host, so all syncs of one client share one stream and one subscription, and one tab holds it for the app. Create one client and open every kind with it. It tells the other tabs what it hears, so a change shows there at once too. They still check every `refreshEvery`, and one of them takes the stream over when that tab closes.
- **Which kinds read.** An event about a row a sync holds, or in its home or folders, is read at once by the syncs of that kind. The other kinds check within `refreshEvery` (30 seconds when that is 0), in case another app put a document of theirs there. All kinds read at once when no kind recognises the event.
- **Subscriptions.** The subscription is kept on the device and opened again on the next visit; the last sync to `disconnect()` removes it. Hypersona keeps 20 subscriptions per app, and every device that opens the app makes one. When the server refuses a new one, `openSync` removes the app's subscription that ends first, most likely one a device left behind, and subscribes again. A device whose subscription was removed subscribes anew when its stream ends. `lws.subscriptions(endpoint)` lists the ones the app holds.
- **Without a stream.** The copy is checked every 30 seconds while the page is visible (`refreshEvery`), and when the page comes back into view. A document whose listing did not change is not read again, and one that did is read with `If-None-Match`. `refresh()` reads now.

### Sign-in ending and disconnect

When the token is no longer accepted, `onAuthRequired` is called and the writes wait. Connect again and call `retryNow()`. It is not called after `close()` or `disconnect()`: a request sent before then and refused after belongs to the connection that ended, and must not undo a Connect the app has started since.

`disconnect()` removes the device copy, the outbox, the refused writes and the remembered addresses of this sync only, also what an earlier version of the kind left: another persona or shape keeps its pending writes. Other open tabs of the app go on sending what they have, but keep none of it on the device until they are loaded again. Closing such a tab before it has sent a change loses that change. The device copy holds the person's data, never a token.

### Files of a kind

`openFileSync(client, kind, options)` does the same for files whose body is not RDF, such as Markdown documents. A `FileKind` names the kind's shape IRI, which the file declares with `dcterms:conformsTo`, its media type, and the `details` its metadata may hold, such as a title and the people it mentions. A file of any version with the same major counts as the kind, as for documents: an app moved from `docs@1.0.0` to `docs@1.1.0` still finds the files made before, and an update keeps the version the file states.

```js
import { openFileSync } from '@hypersona-org/sdk/sync'

const pages = openFileSync(client, {
  iri: 'https://shapehub.org/hypersona/docs@1.0.0#Document',
  name: 'Document',
  mediaType: 'text/markdown',
  details: {
    title: { iri: 'http://purl.org/dc/terms/title', kind: 'string', required: false },
    mentions: { iri: 'https://schema.org/mentions', kind: 'iri', required: false, many: true },
  },
}, { container: 'Docs', folders: true })
const page = pages.insert({ body: '# Shed\n\nA new roof before March.', title: 'Shed plan' })
pages.update(page.key, { title: 'Shed roof' }) // writes the metadata only
```

- A row's data is `body` plus the details. A new body is written to the file with `If-Match`; new details are written to the file's metadata (its `describedby` resource) as Turtle about the file by its full IRI, never `<>`, and every other statement there is kept. A change writes only the part that changed. The two parts are two writes, each with its own `If-Match`, not one: when the body is stored and the metadata changed elsewhere meanwhile, the sync reads both again and merges per property, so the body change stays and nothing is lost.
- A conflict is merged per property as above, the body counting as one property. A change to the metadata does not change the file's listing stamp, so each file is read with `If-None-Match` on every check.
- A detail of kind `enum`, such as the kind of a Memory, is written to the metadata as the address of the choice and read back by its short name, as for documents. A value the binding does not know, such as a choice a newer version added, reads as it is stored. An update writes only the details that changed, so such a value stays as it was when the app leaves it alone. A value the app sets for an `enum` detail is a short name or an absolute address, and one for an `iri` detail an absolute address; an address with a space or one of ``<>"{}|^`\`` in it, or other text, is refused with a `RangeError` before anything is written. A nested node (`node`) cannot be a detail: `openFileSync` throws a `RangeError` when it is called with one.
- A row the type search finds outside the home container and its folders has `elsewhere: true`, for a page another app keeps.
- `fileCollection(client, kind, options)` from `@hypersona-org/sdk` gives the same reads and writes without the device copy.

### Kinds other apps make

`anywhere: true` reads a shape wherever the type search finds it, with no home container: for suggestions an agent leaves, or the people another app keeps. Nothing is created, and `insert` is refused, so an app that may only read, change or remove a kind needs no grant to create it.

### Links, several values and nested nodes

| Property kind | Read and written as |
| --- | --- |
| `iri` | A link, given as its IRI. |
| marked `many` | An array, in no particular order. |
| `node` | A node nested in the same document: an object with its own `properties`. |

A binding generated by an SDK newer than 0.5.1 names the nested shape (`node`: its term in the context and its class). The SDK then writes each nested node as it writes the document's own node, with that term as `@type` and its properties under their short names, because the shape's context defines a nested shape's terms only inside a node of its type. The node's class is then in the data, so a search by type finds the document. A type on a nested node is data, and asks no grant for a second kind. A binding generated before has no `node`, and the SDK writes its nested nodes untyped, with their properties under full IRIs: regenerate the bindings to get the short form.

A nested node read from storage keeps what the shape does not name. Its `@id` (a `#fragment` of the document, say), its types and its other properties are held in the entity's `rest` and written back on `update`:

- A nested value written back unchanged gets them back, in any order.
- A single nested value edited in place keeps them too.
- A changed value among several is written as a new node. It may replace another one, and a replacement never takes the old node's id or facts.

## Repeating events

`@hypersona-org/sdk/recurrence` works out when a repeating event happens. An `Event` of the `calendar` package, 1.1.0 or later, that repeats is one document: its `recurrence` holds the repeat rule, the value of an `RRULE` in an `.ics` file ([RFC 5545](https://www.rfc-editor.org/rfc/rfc5545)). `occurrences(event, { from, to, timeZone })` answers the start and end of each time it happens in a range, in order.

```js
import { occurrences } from '@hypersona-org/sdk/recurrence'

const january = { from: new Date(2027, 0, 1), to: new Date(2027, 1, 1) }
for (const { start, end } of occurrences(event, january)) console.log(event.summary, start, end)
```

| Field of the event | What it does |
| --- | --- |
| `start`, `end` | The first time. An event without a rule happens once. |
| `recurrence` | The rule, such as `FREQ=WEEKLY;BYDAY=TU`. |
| `timeZone` | The IANA name of the zone the event is planned in. It keeps its hour there when the clocks change. |
| `allDay` | The event takes whole days and falls on the same day in every time zone. Take the day from the text, `start.slice(0, 10)`. |
| `exceptions` | The original starts of the times that are skipped. |

- **The range.** `to` is not in it. A time that began before `from` and has not ended is included. `timeZone` is the zone of the person who looks: a browser fills in the device's, and a server has to name it.
- **A cancelled or moved time.** Put its original start in `exceptions`. Write a moved time as an event of its own, without a `recurrence`.
- **The first time** is given even when it does not fit the rule. A skipped time still counts towards the rule's `COUNT`.
- **A time the clocks skip**, such as 02:30 on the night they go forward, does not happen that day.
- **A rule that cannot be read**, or that takes too much work, counts as no rule: the event is given once, at its start. A rule made to be slow is stopped after about a second. One file can hold many of them, so an app that takes in calendar files of others also limits how many repeating events it takes from one file.

## Shape features typegen reads

Typegen reads the JSON Schema and JSON-LD context ShapeHub serves for a shape. The table lists each construct and whether typegen accepts it, with the case that shows it. It is rendered from the SDK's own tests, so it matches what the package does.

<!-- generated:typegen-shape-features -->
| Feature | Support | Code | What the test shows |
| --- | --- | --- | --- |
| string | supported |  | The `todo` 1.0.0 shape gives a required `name: string`. |
| date-time string | supported |  | A string with `format: date-time` and the pattern beside it is accepted. The emitted type is `string`. |
| date string | supported |  | A string with `format: date`, or one without a format whose context term has `@type` `xsd:date`, as ShapeHub serves it. It is written as an `xsd:date`. The emitted type is `string`. |
| string enumeration | supported |  | A local `$ref` to a string enum becomes a union of short names. The full IRI is not a member of that type. |
| required property | supported |  | A property listed in `required` is emitted without `?`. |
| optional property (0..1) | supported |  | A property absent from `required` is emitted as optional (`endTime?: string`). |
| sensitive annotation | supported |  | `sensitive: true` is copied onto the interface as `/** @sensitive */` and onto the binding as `sensitive: true`. `sensitive: false` leaves the property unmarked. |
| boolean | supported |  | A property of `type: boolean` is emitted as `boolean`. |
| IRI string | supported |  | A string with `format: uri`, which ShapeHub emits for a property whose value is an IRI, is emitted as `string` of kind `iri`. The context term gives the IRI of the property. |
| several values | supported |  | A property of `type: array`, which ShapeHub emits for a property without `maxCount 1`, is emitted as an array of its items and marked `many`. The values come in no particular order. |
| nested node | supported |  | `oneOf` a link or a local node definition, which ShapeHub emits for an `hsd:nodeShape` property, is emitted as an interface of its own and bound as kind `node` with the nested properties. The nested shape's context term gives their IRIs. |
| minLength on a plain string | supported |  | `minLength` is copied onto the binding. The client refuses a shorter value before it writes. |
| minLength on a plain string with several values | supported |  | ShapeHub writes the `minLength` of a property without `maxCount 1` beside `items`. It is the shortest each value may be, so it is copied onto the binding and the client checks every value. |
| whole number with the bounds of its datatype | supported |  | An `integer` with exactly the 64-bit `minimum` and `maximum` ShapeHub emits for `xsd:integer` is emitted as `number` of kind `integer`. Other bounds are refused. |
| decimal number | supported |  | A string with exactly the pattern ShapeHub emits for `xsd:decimal` is emitted as `string` of kind `decimal`: text such as `"12.50"`, so no digit is lost. The client refuses anything else before it writes. |
| sensitive annotation on an enumeration | supported |  | `sensitive: true` on an enumeration property is copied onto the interface and the binding. |
| unions | refused | `keyword` | A property set to `oneOf` string or integer. |
| arrays of arrays | refused | `type` | A property of `type: array` whose items are arrays. |
| nested objects | refused | `type` | A property of `type: object`. |
| references to something that is not a definition | refused | `ref` | A `$ref` that is not a local `#/$defs` enumeration. |
| non-string enumerations | refused | `enum` | An enumeration whose members are numbers. |
| enumeration members the context does not define | refused | `enum-context` | A string enum member with no IRI in the context. |
| a second context term that no nested node uses | refused | `multiple-contexts` | A context document with a second top-level term. |
| a property the context does not map | refused | `context` | A property removed from the shape context. |
| minLength on a date-time | refused | `keyword` | A `minLength` on a string with a `format`. It is carried only on a plain string. |
| minLength that is not a whole number | refused | `keyword` | A string property with `minLength: 1.5`. |
| maxLength | refused | `keyword` | A string property with `maxLength`. |
| pattern on a plain string | refused | `keyword` | A `pattern` on a string that is not a date-time, other than the pattern of a decimal. |
| minimum | refused | `keyword` | An integer property with `minimum`. |
| maximum | refused | `keyword` | An integer property with `maximum`. |
| const | refused | `keyword` | A property with `const`. |
| multipleOf | refused | `keyword` | A number property with `multipleOf`. |
| a constraint on the enumeration definition | refused | `keyword` | `minLength` on the enumeration definition. |
| a constraint at the schema root | refused | `keyword` | `additionalProperties` on the schema root. |
| a schema with no title | refused | `no-title` | A schema whose `title` was removed. |
| a title that is not a plain type name | refused | `title` | A schema whose `title` is `Todo {}; alert(1); interface X`. A title becomes the name of a TypeScript type. |
| an enumeration property whose name is not a plain identifier | refused | `property` | The enumeration property renamed to `x = 1; export const injected = 1; type Y`. Its name becomes part of the name of a TypeScript type. |
| a sensitive annotation that is not a boolean | refused | `keyword` | `sensitive` set to a string. |
| a sensitive annotation on the schema root, which is not a property | refused | `keyword` | `sensitive` on the schema root. |
| a sensitive annotation on an enumeration definition | refused | `keyword` | `sensitive` on the enumeration definition. |
<!-- /generated:typegen-shape-features -->

### What generation carries

Constraints are never silently lost: generation carries a keyword or refuses the shape.

- **Carried:** `type`, `format`, `enum`, a `$ref` to a local enumeration, `pattern` only beside `format: date-time`, `minLength` on a plain string, a boolean `sensitive` annotation, and the property hints `sh:name`, `sh:description` and `sh:order`.
- **Refused:** any other keyword, including `anyOf`, `allOf`, `not` and conditionals, with `UnsupportedShapeError` (`code: 'keyword'`).
- **Checked before a write:** a `minLength` is copied onto the binding, and `create` and `update` refuse a shorter value with `ClientViolationError` before anything is sent.
- **Not checked by the type:** the date-time pattern. The server checks it on write.
- **Dates:** a string with `format: date`, or a plain string that the context types as `xsd:date`, binds as the `date` kind, written as `xsd:date`. A pattern beside it is refused.

`sh:name` and `sh:description` on a property become the field's doc comment. `sh:order` (a finite number) orders the fields: a lower value comes first, and a property without `sh:order` comes after the ordered ones, in schema order. Without those keys the fields keep the schema's property order and have no doc comment.

### Sensitive properties

`sensitive` on a property is an annotation, not a constraint. `true` is copied onto the generated interface as `/** @sensitive */` and onto the binding as `sensitive: true`. `false`, or no keyword, leaves the property unmarked, and any other value fails generation. The mark does not remove the property from reads, writes or listings, and it grants nothing.

## Connect button

`@hypersona-org/sdk/connect` defines the `<hypersona-connect>` element when it is imported in a browser, and does nothing in Node. It shows the label "Connect with Hypersona", the brand or `surface` variant, and the `disabled` and `loading` states of the design system's `HConnectButton`, with the same glyph as [Brand and wording](../../apps/brand/). `full-width` fills its column.

Pressing it fires `hypersona-connect`, which bubbles and can be cancelled. When its `session` property is set and the event was not cancelled, it disables itself, sets `aria-busy`, calls `session.start()`, and sends the browser to the address it returns. If `start` fails, it is enabled again and fires `hypersona-connect-error` with the error as `detail.error`. The event's `detail.problem` holds the reason: `text` is the sentence, `page` the page's address and, when the server is known, `register` the address of your apps there. With `persona="ask"` the press calls `session.start({ persona: 'ask' })` instead, which asks the person which persona to use: a switch persona button. `attachConnect(button, { session, persona })` does the same for a plain `<button>`. `defineConnectButton(tag)` defines the element under another name.

The element also shows that reason as one line under the button: what failed, the address of the page and, when it knows the server, a link to your apps there. The usual cause is a page address that is not one of the app's redirect URIs. Everyone who presses the button sees the line, so a published app with a wrong setting shows it to the people who use it. When Hypersona refused the request, the sentence ends with its reason, such as which kind it does not know. To show your own message instead, call `preventDefault()` on `hypersona-connect-error`; `detail.problem.text` is the sentence the element would have shown. A button made with `attachConnect` fires the same event and shows nothing itself.

For a button you draw yourself, the same entry exports its parts:

| Export | What it is |
| --- | --- |
| `CONNECT_LABEL` | The label, word for word. |
| `connectGlyph(variant)`, `connectButtonCss` | The glyph as inline SVG, and the styles of `assets/connect-button.css` as text. |
| `isConnectVariant(value)` | Whether a value is one of the two variants, `brand` and `surface`. |
| `connectProblem(error, { page, server })` | The sentence, page and link of `detail.problem` for a failed start. |
| `CONNECT_EVENT`, `CONNECT_ERROR_EVENT`, `CONNECT_ELEMENT_TAG` | The names of the two events and of the element. |

`@hypersona-org/sdk/connect` and `@hypersona-org/sdk/oauth` import nothing outside the package. `assets/connect-button.css` and the two glyph files are in the package for a page with no script.

## OAuth helpers

`OAuthSession` runs the whole sign-in for an app: it builds the request, handles the callback, keeps the tokens and refreshes them. The lower-level helpers are `discover`, `createAuthorizationMaterial`, `buildAuthorizationRequest`, `exchangeCode`, `parseCallback` and `bearerFetch`. `discover` reads protected-resource metadata, then `/.well-known/oauth-authorization-server`, and falls back to `/.well-known/openid-configuration`. `resourceMetadataFromChallenge` reads the metadata address from a `401` response, `verifyOpenIdNonce` throws when the `nonce` of an ID token is not the one you sent, and `SERVICE_TOKEN_TYPE` is the token type a service signs in with.

### Start and complete

`OAuthSession.start` returns an authorization request: response type `code`, PKCE S256, a new verifier and `state` each time, and a `resource` parameter. `complete` checks `state` once, exchanges the code and keeps the token in memory.

Leave `resource` out when the app does not know the persona yet, which is the usual case. `start` then asks for `openid` with a nonce and sends no `resource`. After `complete`, `connection()` returns:

| Field | Value |
| --- | --- |
| `subject` | The person's identifier, from the ID token's `sub`. It is the same for every persona of that person, so it is not a key for the data you keep. |
| `storage` | The persona's storage, from the token response, as [Find the persona after sign-in](../../reference/oauth/#find-the-persona-after-sign-in) describes. Pass it to `createClient`, and compare it to tell two connections apart. |
| `name` | The persona's name, to show to the person, when the ID token has one. |

Both addresses must be on the issuer's origin, or the session keeps no token. `findStorage(personaIdentifier, { issuer })` reads the storage from a persona's identifier document, `{base}/cid/{personaId}`. It does not take a `subject`, because a person's document names no storage.

### Ask for access

Pass `access` to say what the app asks for: `{ datatypes, actions, purpose }`. `datatypes` are shape IRIs from ShapeHub; anything else, such as a bare `rdf:type`, gets `400 invalid_authorization_details`. `actions` are `read`, `create`, `modify`, `delete` or `discover`.

With `access`, `start` pushes the request to the server's `pushed_authorization_request_endpoint` with those authorization details, and the address it returns holds only `client_id` and `request_uri`. Without it, `start` sends a plain `/oauth/authorize` request, which a pre-trusted client or a registered app may do.

To ask for different actions on different kinds, pass a list. Each entry becomes its own authorization detail, and its actions apply to its own `datatypes` only. Give the purpose on one entry, or the same purpose on each:

```js
access: [
  { datatypes: [person], actions: ['read'] },
  { datatypes: [doc], actions: ['read', 'create', 'modify', 'delete'], purpose: 'Write your documents' },
]
```

The consent screen shows the person what was asked. Asking grants nothing.

Pass `whileAway: true` next to `access` to ask whether the app's own server may use the same access while the person is away. `start` then sends each entry a second time, for the app itself, and the consent screen has a step with the switch "Works while you're away". The app has to host its own client ID document and list a key in it. Without one, `start` rejects with `invalid_authorization_details`. Without `access`, it throws a `TypeError`.

Pass `shareRecipients: true` next to `access` in an app that shows [who the person shares with from it](../../apps/share/#see-who-the-person-shares-with). The consent screen then asks the person whether the app may, and asks nothing about it when the option is left out. Without `access`, `start` throws a `TypeError`.

Pass `sharedWithMe: true` next to `access` in an app that shows [what others share with the person](../../apps/shared-with-you/). The consent screen then asks the person whether the app may, and asks nothing about it when the option is left out. Without `access`, `start` throws a `TypeError`.

### Keep the connection

Nothing is persisted unless the app passes `store`: `sessionStorage` for one tab, or `localStorage` for the browser, also after the app is closed. With a store, the page the person comes back to completes what the earlier page started, and a reloaded page stays connected until `disconnect` is called or the token can no longer be refreshed.

The stored record holds the PKCE verifier until the callback, and the access and refresh tokens after it, so anything that can read the store can use the connection. A stored record is used only when it names the configured issuer and a token endpoint on that issuer's origin. Otherwise the pending request is dropped and discovery runs again.

When the token response has a refresh token, `fresh()` trades it for a new access and refresh token once the access token has expired or expires within a minute. `bearerFetch` calls it before each request to the Hypersona origin. The server accepts each refresh token once and ends the connection when a used one comes back, so one refresh runs at a time, also across a browser's tabs through the Web Locks API. A refused refresh disconnects and keeps the remembered persona; an unreachable server, a `429` or a `5xx` keeps the refresh token for the next request.

### Work while the person is away

`ServiceSession` is the `TokenSource` for a server with no person signed in. [Work while the person is away](../../how-to/sign-in-as-a-service/) shows the steps.

| Option | Value |
| --- | --- |
| `issuer` | `{base}`. |
| `clientId` | The `https` address of the app's client ID document, without a query or fragment. |
| `storage` | The storage of the persona it works for. One session is for one storage. |
| `key` | The private key, a `CryptoKey` or a JSON Web Key, on P-256 or P-384. |
| `keyId` | The part after `#` in the key's `id` in the document. |
| `fetch`, `now`, `timeoutMs` | Optional. The timeout is 10,000 ms by default. |

`fresh()` signs a JWT that lives for one minute, [exchanges it](../../reference/oauth/#a-service-signs-in-for-itself) for an access token, and does so again when that token expires within 30 seconds. When the exchange fails for a passing reason (no network, a `429` or a `5xx`), it gives the token it has until that expires. Any other failure is an `OAuthError` with the server's `code` and `status`. It keeps nothing outside memory, and a logged session shows neither the key nor a token.

### Disconnect

`disconnect()` signs the app out at once: it drops the token, a pending request and, unless you pass `keepPersona: true`, the remembered persona. When the server names a `revocation_endpoint` on its own origin, it also sends the refresh token there (RFC 7009), or the access token when there is no refresh token, so a copy of the token stops working too. It does this in the background, with no cookies and `keepalive`, so it still goes out when the page closes. The outcome changes nothing in the app, and without network the server's copy lapses when the refresh token does. It also holds against an answer still on its way: tokens that arrive later are revoked, not kept, and a `complete()` that is still waiting rejects with `no_pending_authorization`.

### Choose the persona

The `persona` option decides which persona the next connection starts with:

| `persona` | What `start()` sends |
| --- | --- |
| `remember`, the default | The `storage` of the last connection as `login_hint`, kept with the session record. After a token expires, the person comes back to the same persona, with no page when it still allows the app. `disconnect()` forgets it; `disconnect({ keepPersona: true })` drops only the token, for an app that lost its access. |
| `ask` | `prompt=select_account` and no hint, so every connection asks which persona. Nothing about the persona is kept. |

`start` also takes options for one request:

| Option | What it sends |
| --- | --- |
| `start({ persona: 'ask' })` | `prompt=select_account` and the remembered hint, so Hypersona asks which persona and marks the one in use without picking it. |
| `start({ loginHint })` | A persona the app knows, as the `storage` of an earlier connection. |
| `start({ review: true })` | `prompt=consent`, so the person sees the consent page and can change what the app may do. |
| `start('<address>')` | A string is still the `resource_metadata` address. |

A pushed request carries `login_hint` and `prompt` in the pushed body. A session with a `resource` sends no remembered hint: the resource already names the persona. `buildAuthorizationRequest` takes `loginHint` and `prompt` (`none`, `consent`, `select_account`) as well, and refuses an empty hint, a hint with spaces or longer than 600 characters, and `none` with another value.

When a connection completes for another persona than the one before, the session fires `persona-changed` (`PERSONA_CHANGED_EVENT`) with `detail.previousStorage`, the earlier storage when the session knew it, `detail.previous`, the earlier `subject`, and `detail.connection`. Two personas of one person have the same `subject`, so compare `previousStorage` with `connection.storage`. Clear what the app kept from the earlier persona's storage there.

### Several personas

`multiplePersonas: true` on the session asks for several personas in one approval and keeps a connection in each. It throws a `TypeError` without `access`, or together with `resource`. [Work in several personas](../../apps/several-personas/) builds an app with it.

| On the session | What it gives |
| --- | --- |
| `personas()` | An entry for each persona the app is connected in, and an empty list when it is not connected. The first is the persona the app was connected in first. |
| `connection()`, `token()`, `fresh()` | The first entry's. |
| `start({ persona: 'ask' })` | The approval page with the connected personas switched on, to add one. The new entry comes last, and one that is switched off there stays. |
| `visit(storage)` | The first entry's. |
| `disconnect()` | Signs out of all of them. |

| Field of an entry | Value |
| --- | --- |
| `storage` | The persona's storage. Compare it to tell two personas apart. |
| `name` | The persona's name, when the server gave one. |
| `auth` | The tokens for this storage and no other. `createClient` takes the whole entry. |
| `visit(storage)` | The tokens for a storage that [shares something with the person](../../apps/shared-with-you/), with the access the app has in this persona. |

A client made with the session itself sends each address the token of the persona it belongs to, and no token to a storage the app is not connected in.

When the list changes, in this tab or another, the session fires `personas-changed` (`PERSONAS_CHANGED_EVENT`). `detail.added` holds entries, and `detail.removed` the `storage` and `name` of each persona the app has lost: the person turned it off there, its access there reached the end date, or it signed out.

`complete()` resolves when the SDK has [asked for the tokens](../oauth/#several-personas-in-one-approval) of every persona once. A busy server is asked again in the background, for ten minutes at most and also after a reload, and a request whose answer got lost is repeated once. `personas-changed` tells when that persona is in. With a server whose metadata does not say `multiple_personas_supported`, each approval gives one persona.

The list is of the device: someone else who signs in on the approval page adds their persona to it, so call `disconnect()` before another person connects. An event stream reaches one persona at a time, and the syncs of the others check every `refreshEvery`.

### Security

- `AuthorizationRequest.codeVerifier` is a secret. A host that logs the request logs the verifier.
- Discovery and token requests use `redirect: 'error'` and `credentials: 'omit'`, so a redirect fails instead of sending the code and verifier elsewhere.
- The callback's `state` is compared in constant time and spent once verified.
- An `iss` on the callback (RFC 9207) must equal the issuer, and is required when the metadata advertises `authorization_response_iss_parameter_supported`.
- Callback and token `error` values outside a safe set of characters and length are reported as `server_error`.

## Limits

- The SDK does not check the server's version: the service does not announce one.
- `OAuthSession` sends `scope` when given, and a `nonce` only when `scope` contains `openid`, which then requires one. It checks the ID token's `nonce` when one was sent, and for a session without a `resource` also that `iss` is the issuer and `aud` holds the client id. It does not verify the ID token's signature: the token is read from the token endpoint's own response. Without `access` it sends a plain `/oauth/authorize` request, which a pre-trusted client or a registered app may do. With `access` it uses `/oauth/par` first.
- `shape()` creates a container when it finds none with the title. A token limited by a grant may create and title a container when the grant holds `create` on a shape. Without `create`, `shape()` fails with HTTP 403. A container can be titled only right after it is created, while it is empty.
- Types are not validity. A 422 stays a 422 whether or not the client pre-check passed.
- Values are returned as stored, with native coercion: a numeric property written as `"007"` may read back as `7`.
- A shape binding grants nothing. See [Grants and consent](../../understand/grants/).
- No token persistence unless a `store` is passed, no dynamic client registration, and no retry after a 401 in the OAuth client.
- Discovery and token requests time out after 10000 milliseconds by default, and use `redirect: 'error'`.
- The SDK does not model a grant and does not open an approval page.

## Errors

- `LwsError`: the server answered with a status the call does not treat as success. `problem.violations` is present when the body carried them. `code` is the code the problem body names, such as `quota_exceeded` on a 507 or `persona_limit` on a 409, or else a [denial code](../../reference/errors/#denial-codes) from the `WWW-Authenticate` challenge; the message is then the server's sentence for the person. A page on another origin cannot read `WWW-Authenticate`, so there a 404 has no code. `problem.type` and `problem.instance` are the problem body's, and `problem.retryAfter` is the `Retry-After` header in seconds. In offline sync, a write refused with 507 (the storage is full), 501 or 505 is `failed`, with the `code` in `failure(key)`, and is not retried until you call `retry(key)`.
- `ContextNotAllowedError`: a document names a JSON-LD context on an origin the client does not read from, see [Create a client](#create-a-client). It is thrown too when a context on an allowed origin answers with a redirect, which is not followed.
- `ClientViolationError`: the optional JSON Schema pre-check failed before the request.
- `ShapeMismatchError`: `code` is `not-this-shape`, `missing-required`, `outside-enumeration` (text where a choice belongs), or `unreadable`.
- `UnsupportedShapeError`: the generator refused a construct.
- `OAuthError`: `code` is the server's OAuth `error` value, or one of `discovery_failed`, `invalid_request`, `state_mismatch`, `no_pending_authorization`, `invalid_token_response`, `server_error`. `description` is the server's own sentence on why it refused a connect or token request, such as which kind it does not know. It is on one line, at most 300 characters, and `undefined` when the server gave none. The message ends with it. Neither includes the authorization code, the PKCE verifier, the state, or the token.
