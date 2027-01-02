---
title: "Shapes and ShapeHub"
description: "A shape describes a kind of document, such as a to-do or a note. Hypersona checks every write that declares one, so an app can rely on what an agent wrote, and the other way round."
mode: explanation
verified:
  commit: 06137dbc052f9966c7abc9693cde3ffa0badad45
  evidence: "Read in code at this commit: GET {base}/shapes, the JSON-LD context and JSON Schema per shape, the catalog at {base}/catalog, the Link header and the MCP shape argument, the file kinds, extends, metadata shapes and the todo versions. An accepted write and refused writes over LWS and MCP ran against an instance of commit 34127fa. Not run against staging for this page. On 4 Dec 2026 the shape and package addresses were changed to ShapeHub's own, https://shapehub.org (THU-860): read in code, and ran in ShapeHubOwnHostTest and the SDK tests against a test server. Not run against the hosted service, where shapehub.org answers once its DNS record and the release with THU-860 are live. On 2 Jan 2027 the rows for todo 1.6.0 and 1.7.0 were read in both packages on https://shapehub.org (production, app 8.10.0)."
---

A shape is an agreement about what a kind of document looks like, and Hypersona enforces it. Because the store checks every write, your app can rely on a to-do an agent wrote, and an agent can rely on one your app wrote. Nobody has to trust anybody's parser.

<figure class="hs-illustration">
  <img class="hs-on-light" src="../illustrations/shape-light.png" width="336" height="240" alt="A person looks at a dashed outline labelled shape and a to-do document beside it. A tick says it fits.">
  <img class="hs-on-dark" src="../illustrations/shape-dark.png" width="336" height="240" alt="A person looks at a dashed outline labelled shape and a to-do document beside it. A tick says it fits.">
</figure>

```mermaid
flowchart LR
  client[App or agent] --> write[Write that declares a shape]
  write --> check{Document matches the shape?}
  check -->|yes| stored[Stored]
  check -->|no| rejected[Refused, nothing stored]
```

Shapes live on ShapeHub, at `https://shapehub.org`. Every shape IRI has one form, `https://shapehub.org/{developer}/{package}@1.0.0#Kind`, and Hypersona's own packages have the developer name `hypersona`. `{base}` is the address of the Hypersona service, `https://app.hypersona.org`, which stores the data.

A shape published before ShapeHub had its own address is also known by the address it had then: `https://hypersona.org/shapehub/{package}@1.0.0#Kind` for Hypersona's own, and `{base}/shapes/{developer}/{package}@1.0.0#Kind` for a developer's. Both addresses name the same shape, for good. A document, a grant or a search that uses one finds what was saved with the other, and the files answer at both.

## A shape lists properties and their rules

A shape names its properties and says, for each one, how many values it takes and of what sort: text, a number, a date, a choice from a list, or the address of another document. The `Todo` shape, for example, needs exactly one `name`, one `actionStatus` and one `dateCreated`, and allows at most one `endTime`.

Shapes come in packages, and a package has versions. A shape's IRI holds both, such as `https://shapehub.org/hypersona/todo@1.5.0#Todo`. The same address works in a browser and in code: a browser that opens `https://shapehub.org/hypersona/todo` gets the page about the package, and a client that asks for it gets the package itself, as Turtle. [Versions](./versions/) says how to name a version, a minor or a major, and what may change between them.

## ShapeHub is the catalogue

ShapeHub lists the packages everyone may use. People browse it at `https://shapehub.org`. A client reads the same list as JSON from `GET https://shapehub.org/`, with `Accept: application/json` and no account. For each shape it gives two files:

- A **JSON-LD context**, which maps short names such as `name` to IRIs. A document points at it with `@context`.
- A **JSON Schema**, which your app can use to check a document before sending it.

Hypersona ships packages for everyday things such as to-dos, notes, people, events, recipes, places and files: [Hypersona's own kinds](./hypersona-kinds/) lists them all. A developer can [publish their own](./publish/) under their developer name: [Make your first shape package](./first-package/) is the tutorial. Pick an existing kind when one fits: every app and agent that reads it then works with your data.

## A document opts in by declaring the shape

A document is checked only when its metadata says it conforms to a shape. A client says so when it creates the document: with a `Link` header over LWS, or the `shape` argument of `create_resource` over MCP. [Read and write typed data](../apps/read-and-write/) shows both.

From then on every write to that document is checked, whichever client sends it. A write that fails stores nothing and answers with the violations: which property, and what is wrong with it.

A document that declares no shape is stored as it is. Its `@type` alone does not select a shape.

## A plain file has a kind too

A Markdown note or a PDF is not a document of properties, but it is still a kind of data a person can approve. A file kind is a shape whose content is a file of one media type. The service ships [base kinds](./hypersona-kinds/#files) for text, PDFs, pictures, video, audio, data and office files.

A file saved with no shape gets the base kind of its media type, so a Markdown note is a Markdown file without the client doing anything. A file of a media type with no base kind, such as a zip, has no kind. The service sets the kind itself: it shows as a `type` link on the file and beside the metadata an agent reads, and a client cannot set or remove it.

## A shape can extend another

A memory can say what kind it is (a preference, a fact, a project or a person), what it is about and which agent learned it. Note, Memory and Agent skill extend Markdown file. A client that names one of them when it saves gets the narrower kind, and a search for Markdown files still finds it. Access follows the same line: [access to a kind covers the kinds that extend it](../understand/grants/#a-kind-covers-the-kinds-that-extend-it).

A shape can also require facts about the resource itself, in its metadata. An Agent skill needs a title and a description, and a save without them is refused.

## The to-do shape, version by version

`todo` is the package most examples on this site use. Each version adds to the last, and an app on an older version still reads a newer to-do:

| Version | What it adds |
| --- | --- |
| 1.0.0 | `name`, `actionStatus` (`PotentialActionStatus` or `CompletedActionStatus`), `dateCreated`, and an optional `endTime`. |
| 1.1.0 | Refuses an empty `name`. |
| 1.2.0 | Four optional properties: `due` (a date and time), `starred` (true or false), `description` (a note), and `stepOf` (the address of the to-do this one is a step of). |
| 1.3.0 | Statuses of a list's own, such as "Planted". A to-do adds an optional `statusGroup` (Not started, In progress, Waiting or Done) and `status`, the address of its `Status`. `actionStatus` still says whether it is done. `Status` is a kind of its own, which an app asks for separately. |
| 1.4.0 | `tags`: any number of short, non-empty words, such as "errand". An app on 1.3.0 reads a tagged to-do, but does not keep its tags when it saves it. |
| 1.5.0 | No new fields. The kind is labelled "To-do", the word a person reads, on Hypersona's screens. |
| 1.6.0 | No new fields on a to-do. The four statuses every list starts with [come with the package](../apps/choices-and-instances/#offer-what-the-package-publishes), as instances of `StartingStatus`. |
| 1.7.0 | Seven optional properties. When and how long: `plannedStart` and `duration`. Who does it: `assignee` (a person) or `assistant` (an assistant's name, which gives it no access). What it belongs to: `page` (a document), `after` (the to-dos that come first) and `movesWith` (an event it moves along with). |

Access a person gave to to-dos covers every 1.x version.

## Reuse a kind before you make one

A shape is worth most when many apps use it. A to-do that Folio Tasks, a calendar app and an agent all read as `todo` follows the person from one to the next. The same data in three private kinds stays in the app that wrote it, which is the lock-in Hypersona exists to end.

Reuse also costs the person less. A person approves a kind once for each app. An app that asks for a kind the person already shares with other apps asks for something they recognise. An app that asks for a new kind asks them to trust one more description of their data.

So start from [Hypersona's own kinds](./hypersona-kinds/) and the rest of ShapeHub:

- **A kind fits as it is.** Use it. Your app reads what other apps wrote, and theirs read yours.
- **A kind almost fits.** Use it, and keep what it lacks in a kind of your own that points at it by address. If it should grow, ask its maker for a new minor version.
- **A kind is narrower than yours, or broader.** A shape can extend another: access to the broader kind covers yours, and a search for it finds yours.
- **Nothing fits.** Make a new kind. Reuse schema.org properties where the meaning matches, so the data stays readable to anyone who knows them. [Make your first shape package](./first-package/) walks through it.

## What a shape does not do

- **It does not grant access.** Knowing a shape gives a client nothing. A [grant](../understand/grants/) does.
- **It does not make clients agree on meaning.** Two apps can use `description` differently and both pass the check.
- **The JSON Schema is not the final word.** It checks the JSON text. Hypersona checks the RDF the document parses to, and the two can disagree on unusual spellings. A write the server refuses is refused, whatever the schema said.
