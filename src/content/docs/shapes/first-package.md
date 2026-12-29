---
title: "Make your first shape package"
description: "From an empty file to a published kind of data: write a small package, check it, publish it, generate TypeScript types for it, and store one thing of that kind."
mode: tutorial
verified:
  commit: 9305ab1ad20dd8a52f3b2e1fd6dec6a66b9e2cdb
  versions: "Server 5.1.0 in dev mode (JDK 25, PostgreSQL from Dev Services, Keycloak in place of Google), @hypersona-org/sdk 0.1.0 built from packages/sdk, Node 22"
  evidence: "Ran on 24 Nov 2026 against a local server of this commit with the base http://localhost:8080 and the developer name acme: shapes init, check (fine, and refused with iri_outside_package), publish (201, then version_exists), the context and schema downloads, hypersona-typegen with --import, and the two writes (201 with the context in the document, 422 NOT_IN_ENUMERATION for a value outside the list). The outputs below are those runs with the production base put in. A write whose @context is the context address was refused (THU-695), so step 6 puts the context in the document. Not run on staging. On 3 Dec 2026 the commands were changed to the top-level spelling (`hypersona check`, `hypersona publish`; `hypersona shapes <command>` still works, read in project-cli.ts) and the shape IRI to the @ form; `shapes init` and its output ran with SDK 0.4.0 built from packages/sdk, the rest was not run again. On 4 Dec 2026 the shape and package addresses were changed to ShapeHub's own, https://shapehub.org (THU-860): read in code, and ran in ShapeHubOwnHostTest and the SDK tests against a test server. Not run against the hosted service, where shapehub.org answers once its DNS record and the release with THU-860 are live. On 6 Dec 2026 the command line's output changed to a first line with a mark, details under it and a Next line (THU-931): that format ran in shapes-cli.test.ts, project-cli.test.ts and term.test.ts, and against app.hypersona.org for init, search, add, update and pull; the example lines on this page are written in that format, not captured from the hosted service. On 22 Dec 2026 the default address of check, publish, release and status, and the refusal when the manifest names another service, ran in shapes-cli.test.ts on the branch that adds them (THU-1235), not against the hosted service. On 24 Dec 2026 the choices got the package's own address (THU-1241): the package of the tutorial with the example of Package terms was checked and published as 1.0.0, and checked as 1.1.0, in a server test on hypersona-app main (aa533455), not against the hosted service. On 26 Dec 2026 the outputs of check and publish were taken again (the tutorial's package, the refusal, and the publish; without the description and the example the check gave both hints): hypersona-app main (107f5d65) answered in a server test, and the command line built from the v0.15.0 tag of the SDK printed those answers, with the production address put in. In the refusal the first address has the form the service keeps, as the review ran it on a server with a ShapeHub address of its own. Not run against the hosted service. On 28 Dec 2026 the two refusals got ShapeHub's own address (THU-1304, server 8.7.0, in production since that day): ran in ShapeHubOwnHostTest, which pins both sentences, not run against the hosted service."
---

At the end of this tutorial you have your own kind of data on Hypersona: a `Book` with a title, an author and a reading state, published under your developer name, with TypeScript types for your app, and one book stored and checked against it.

It takes about 20 minutes. Use made-up books: what you publish is public.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org`. This page uses the developer name `acme`. Put your own wherever you see it.

## Before you start

- An account on the preview. Signing in at `https://app.hypersona.org/sign-in` makes one.
- Node.js 22.12 or later, and npm.
- A look at [ShapeHub](../) first. If a kind there fits your data, use it instead: every app that reads it then works with yours. [Reuse a kind before you make one](../#reuse-a-kind-before-you-make-one) says why.

## 1. Pick your developer name and make a publish key

1. Open `{base}/admin/developer`. The first visit asks for your developer name, such as `acme`: lower-case letters, digits and hyphens. It is part of every address you publish, and it cannot change.
2. Open Publish keys at `{base}/admin/developer/publish-keys` and choose **Make a publish key**. Choose how long it works, from 1 day to 1 year. Copy the key, `hsp_...`. It is shown once.

A publish key can check and publish packages under your name. It cannot read or change anyone's data.

## 2. Start a package file

In an empty folder, install the SDK and set your publish key in the variable the command line reads:

```shell
npm install @hypersona-org/sdk
export HYPERSONA_PUBLISH_TOKEN=hsp_...
npx hypersona shapes init bookshelf.ttl --developer acme --package bookshelf
```

```text
✓ Wrote bookshelf.ttl

Next: edit it, then run hypersona check bookshelf.ttl
```

The file is a package in Turtle with one shape, `Thing`, at version `1.0.0`. You replace it in the next step. `shapes init` writes this one file. For an app, `npx hypersona init --publish bookshelf` writes a `hypersona.json` with the package in it instead: [Publish shapes](../publish/) shows that way.

## 3. Describe a book

Open `bookshelf.ttl` and replace its content with this. Use your developer name in the three addresses.

```turtle
@prefix hsd:    <https://hypersona.org/sdk/domain#> .
@prefix rdfs:   <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd:    <http://www.w3.org/2001/XMLSchema#> .
@prefix schema: <https://schema.org/> .
@prefix skos:   <http://www.w3.org/2004/02/skos/core#> .
@prefix :       <https://shapehub.org/acme/bookshelf/1.0.0#> .
@prefix book:   <https://shapehub.org/acme/bookshelf#> .

# The package: its address, name, version, and what it holds.
<https://shapehub.org/acme/bookshelf> a hsd:Package ;
    hsd:slug "bookshelf" ;
    hsd:packageVersion "1.0.0" ;
    rdfs:label "Bookshelf" ;
    rdfs:comment "Books a person owns or wants to read." ;
    hsd:icon "reading" ;
    hsd:contains :Book, :ReadingState .

# A choice list: a book is one of these.
:ReadingState a hsd:Enumeration ;
    rdfs:label "ReadingState" ;
    hsd:member book:WantToRead, book:Reading, book:Finished .
book:WantToRead rdfs:label "WantToRead" .
book:Reading rdfs:label "Reading" .
book:Finished rdfs:label "Finished" .

# The kind of document, and its three properties.
:Book a hsd:Shape ;
    hsd:name "Book" ;
    rdfs:label "Book" ;
    rdfs:comment "One book, and how far a person is with it." ;
    skos:example :Book-example ;
    hsd:targetClass schema:Book ;
    hsd:property :Book-name, :Book-author, :Book-state .

:Book-name a hsd:Property ;
    rdfs:label "name" ;
    hsd:path schema:name ;
    hsd:datatype xsd:string ;
    hsd:minCount 1 ;
    hsd:maxCount 1 ;
    hsd:minLength 1 .

:Book-author a hsd:Property ;
    rdfs:label "author" ;
    hsd:path schema:author ;
    hsd:datatype xsd:string ;
    hsd:maxCount 1 .

:Book-state a hsd:Property ;
    rdfs:label "state" ;
    hsd:path book:readingState ;
    hsd:enumeration :ReadingState ;
    hsd:minCount 1 ;
    hsd:maxCount 1 .

# A sample book. The check holds it to the shape.
:Book-example a schema:Book ;
    rdfs:label "A novel being read" ;
    schema:name "Middlemarch" ;
    schema:author "George Eliot" ;
    book:readingState book:Reading .
```

What it says:

- A `Book` is a `schema:Book`. It has exactly one non-empty `name`, at most one `author`, and exactly one `state` from the list.
- Where schema.org has a property for the meaning, the path reuses it: `schema:name`, `schema:author`. schema.org has no reading state, so that property gets an address of the package's own.
- Every shape, property, list and example address starts with the version's address, `.../bookshelf/1.0.0#`.
- What documents store has an address without the version, `.../bookshelf#`: the three choices and the predicate `readingState`. So a book saved today still matches when you publish 1.1.0.
- The description and the example are for whoever uses your kind: people read them on ShapeHub, and agents before they write a book. Without them the check still passes, with the hints `no_description` and `no_example`.

[Package terms](../package-terms/) lists every term you can use here.

## 4. Check it

```shell
npx hypersona check bookshelf.ttl
```

```text
✓ bookshelf 1.0.0 is fine
  It would be published at https://shapehub.org/acme/bookshelf@1.0.0

Next: hypersona publish publishes it
```

A check changes nothing. To see a refusal, change `hsd:packageVersion` to `"1.1.0"` and check again:

```text
✗ bookshelf 1.1.0 has 6 errors
  ✗ iri_outside_package  The IRI https://shapehub.org/acme/bookshelf/1.0.0#Book must start with https://shapehub.org/acme/bookshelf/1.1.0#, the address of this version.
  ...

Fix the errors, then run hypersona check again.
Docs: https://developer.hypersona.org/shapes/package-terms/
```

The command lists one line for each address of the old version, in any order, and exits with `1`. Each line prints the address as your file has it. The version and the addresses must agree. Set the version back to `"1.0.0"`.

## 5. Publish it

```shell
npx hypersona publish bookshelf.ttl
```

```text
✓ Published bookshelf 1.0.0
  https://shapehub.org/acme/bookshelf@1.0.0
  Anyone with its address can use it now. It is listed for everyone after Hypersona reviews it.

Next: apps use it with hypersona add acme/bookshelf
```

This version is now fixed. Run the same command again and the service refuses:

```text
✗ The service refused the package: 1 error
  ✗ version_exists  1.0.0 is already published. A published version never changes. Use 1.0.1 or later.

Fix the errors, then run hypersona check again.
Docs: https://developer.hypersona.org/shapes/package-terms/
```

The `Book` shape's IRI is `https://shapehub.org/acme/bookshelf@1.0.0#Book`, the `@` form of the address the package defines it at. Use that form in your app, in grants and in `Link` headers. Hypersona serves a JSON-LD context and a JSON Schema for it beside that address.

## 6. Generate types for your app

Download the two files and generate a TypeScript module from them:

```shell
curl -sO https://shapehub.org/acme/bookshelf@1.0.0/Book.context.jsonld
curl -sO https://shapehub.org/acme/bookshelf@1.0.0/Book.schema.json
npx hypersona-typegen --schema Book.schema.json --context Book.context.jsonld \
  --slug bookshelf --version 1.0.0 \
  --iri 'https://shapehub.org/acme/bookshelf@1.0.0#Book' \
  --import @hypersona-org/sdk --out book.ts
```

`book.ts` holds the type and a binding:

```ts
import type { ShapeBinding } from '@hypersona-org/sdk'

export type BookState = "WantToRead" | "Reading" | "Finished"

export interface Book {
  name: string
  author?: string
  state: BookState
}

export const bookShape: ShapeBinding<Book> = { /* the shape's address and properties */ }
```

The types describe the JSON. The server still checks every write.

## 7. Store a book

Store one book in a persona of yours, over HTTP. You need a token for the persona and the address of a container in it: [Read and write typed data](../../apps/read-and-write/) shows how to get both. Put the context from `Book.context.jsonld` in the document, and name the shape in a `Link` header:

```shell
curl -i -X POST "$CONTAINER" -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/ld+json' \
  -H 'Link: <https://shapehub.org/acme/bookshelf@1.0.0#Book>; rel="http://purl.org/dc/terms/conformsTo"' \
  --data '{"@context": '"$(jq '."@context"' Book.context.jsonld)"',
           "@id": "",
           "@type": "Book", "name": "The Left Hand of Darkness",
           "author": "Ursula K. Le Guin", "state": "WantToRead"}'
```

The answer is `201 Created`, with the book's address in `Location`.

Now send a state that is not on the list, such as `"state": "Lent"`. The answer is `422`, and nothing is stored:

```json
{"status": 422,
 "detail": "The content does not conform to [https://shapehub.org/acme/bookshelf@1.0.0#Book]: 1 violation",
 "violations": [{"kind": "NOT_IN_ENUMERATION", "path": "state", "message": "Not a member of ReadingState"}]}
```

## Check that it worked

- `curl https://shapehub.org/acme/bookshelf/1.0.0` returns your package as Turtle, with no account.
- A `GET` of the book's address with your token returns the book you stored.

## What happens next

- **Your version is usable now** by anyone with its address. A grant covers it when it names the exact shape address.
- **ShapeHub lists it for everyone** once Hypersona has reviewed it. A reviewer checks that the names and labels say what the data is, that it does not copy another package, and that nothing in it looks like a trick to collect data.
- **To change it**, publish a new version: [Publish a new version](../new-version/).

A published version stays public and never changes, also after you delete your account. Put no personal data or secrets in a package.
