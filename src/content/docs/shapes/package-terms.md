---
title: "Package terms"
description: "Every term a shape package may use, on the package, on a shape, on a property and on a choice list, with shared instances, descriptions, examples and skills, and one example each."
mode: reference
verified:
  commit: 9305ab1ad20dd8a52f3b2e1fd6dec6a66b9e2cdb
  evidence: "Read in code at this commit: HsdVocabulary and LiteralDatatype in org.hypersona.sdk 4.3.0, ShapePackage, PackageListing (titles, categories and icons) and PackagePublishing (the address rules and error codes), and the shipped packages under src/main/resources/shapehub. The examples ran on 24 Nov 2026 in packages checked against a local server of this commit (bookshelf and reading-club). Descriptions, examples and skills (THU-477, THU-571, THU-774) ran in ShapeDocumentationTest on 1 Dec 2026. Not run on staging. The byte budget (5 MiB per developer name), the 10 drafts and the publish and check rates (THU-809) ran in PackagePublishingTest and RequestLimitTest on the branch that adds them. On 4 Dec 2026 the shape and package addresses were changed to ShapeHub's own, https://shapehub.org (THU-860): read in code, and ran in ShapeHubOwnHostTest and the SDK tests against a test server. Not run against the hosted service, where shapehub.org answers once its DNS record and the release with THU-860 are live. The rule for property, choice list and member names (THU-844) ran in ShapeTermNameTest and the ShapeHub tests on hypersona-app branches claude/thu-844-property-names and claude/thu-844-member-names, 20 Dec 2026. Updated 21 Dec 2026: the 100 shapes, the 100 choice lists, the limit on what a package takes to compile and too_much_work ran in PackageWorkTest and PackagePublishingTest on the branch that adds them (THU-1207), not against the hosted service. On 24 Dec 2026 the choices got the package's own address (THU-1241): the package of the tutorial with the example of Package terms was checked and published as 1.0.0, and checked as 1.1.0, in a server test on hypersona-app main (aa533455), not against the hosted service. On 26 Dec 2026 the meeting that embeds a book passed the check of hypersona-app main (107f5d65) in a server test, with the address of the book in the @ form and in the slash form. Updated 27 Dec 2026, read in code at hypersona-app v8.6.0 (3748da37), not run against the hosted service: the check of a shape's label (ShapeLabelTest) and of an hsd:oneOf written as a list (PackagePublishingTest). Updated 27 Dec 2026 at hypersona-app v8.6.0: shared instances, hsd:class, labels, meanings and wider choices, and their codes. The examples on this page, put into the bookshelf package of the tutorial, passed the check and were published on a test server, and wrong variants gave choice_label_too_long, several_choice_texts, invalid_broader, instance_not_a_node, instance_does_not_fit, choice_removed_in_same_major and instance_removed_in_same_major. The other limits and codes were read in code (PackageChoices, PackageInstances, ShapeView.checkLinks). Not run against the hosted service. Updated 28 Dec 2026: hsd:searchable ran on the hosted service with check_package (a text and a date mark pass, a text mark on a date is refused with invalid_package). The number of marks, the other refusals and the cover of older versions were read in code at v8.6.0 (3748da37, SearchField, ShapeView.searched) and ran in the server's SearchFieldTest and SearchIndexTest. On 28 Dec 2026 path_changed, became_a_list, no_longer_a_list and min_length_raised were added, live since v8.7.0: ran in PackagePublishingTest against a test server. Not run against the hosted service. Updated 30 Dec 2026, read in code at v8.8.0 (PackagePublishing, ShapesResource) and not run: invalid_slug, invalid_version and the codes that are not about the package. The 401 invalid_token without a key ran against shapehub.org that day. On 31 Dec 2026 the concepts file of a choice list was read from shapehub.org for todo 1.6.0; that it holds every language was read in code (ConceptSchemes) at v8.8.0."
---

A package is Turtle. The `hsd:` prefix is `https://hypersona.org/sdk/domain#`. `rdfs:` is `http://www.w3.org/2000/01/rdf-schema#`, `skos:` is `http://www.w3.org/2004/02/skos/core#` and `xsd:` is `http://www.w3.org/2001/XMLSchema#`.

The examples use the developer name `acme`, the package `bookshelf` at version `1.0.0`, and these prefixes, for the version's own addresses and for the package's, which no version changes:

```turtle
@prefix : <https://shapehub.org/acme/bookshelf/1.0.0#> .
@prefix book: <https://shapehub.org/acme/bookshelf#> .
```

## Addresses

| What | Address |
| --- | --- |
| Package | `https://shapehub.org/{developer}/{package}` |
| Version | `https://shapehub.org/{developer}/{package}/{version}` |
| Shape, property, choice list | `{version address}#{name}`. A shape's name is its `hsd:name`, such as `...#Book`. |

A package name is lower-case letters, digits and single hyphens. A version is three numbers, such as `1.0.0`.

## On the package

| Term | Required | Meaning | Example |
| --- | --- | --- | --- |
| `a hsd:Package` | yes | This node is the package. A file holds exactly one. | `<https://shapehub.org/acme/bookshelf> a hsd:Package` |
| `hsd:slug` | yes | The package name, as in its address. | `hsd:slug "bookshelf"` |
| `hsd:packageVersion` | yes | The version, as in the version address. | `hsd:packageVersion "1.0.0"` |
| `hsd:contains` | yes | Each shape and choice list of the package. A shape not listed here is refused. | `hsd:contains :Book, :ReadingState` |
| `rdfs:label` | no | The title ShapeHub shows, up to 60 characters. | `rdfs:label "Bookshelf"` |
| `rdfs:comment` | no | A description, up to 280 characters. | `rdfs:comment "Books a person owns or wants to read."` |
| `hsd:category` | no | One of `tasks-and-planning`, `food-and-home`, `notes-and-files`, `health-and-fitness`, `money`, `travel`, `people`, `other`. | `hsd:category "people"` |
| `hsd:icon` | no | One of the 24 icons in [Publish a shape package](../publish/#the-rules-a-package-follows). | `hsd:icon "reading"` |
| `hsd:skill` | no | A skill with rules for every shape of the package. See [Skills](#skills). | `hsd:skill :shelving` |

A package needs no `hsd:dependsOn`. When a shape points at a shape of another package, ShapeHub works out the dependency from that link.

## On a shape

| Term | Required | Meaning | Example |
| --- | --- | --- | --- |
| `a hsd:Shape` | yes | This node is a kind of document. | `:Book a hsd:Shape` |
| `hsd:name` | recommended | The shape's name, which its address ends in. Without it, `rdfs:label` counts, then the end of the address. | `hsd:name "Book"` |
| `rdfs:label` | no | The name people read for this kind of data, also on the approval page. Up to 60 characters in each language, with no invisible ones. A publish refuses another label with `invalid_package`. Without one, `hsd:name` shows. | `rdfs:label "Book"` |
| `hsd:targetClass` | recommended | The `@type` of its documents. Without one the check gives the hint `no_target_class`, and the generated context has no type term. | `hsd:targetClass schema:Book` |
| `hsd:property` | yes | Each property of the shape. | `hsd:property :Book-name, :Book-author, :Book-state` |
| `hsd:extends` | no | A shape this one narrows, named by one exact version. It inherits that shape's properties, and access to that shape covers this one. | `hsd:extends <https://shapehub.org/acme/bookshelf@1.0.0#Book>` |
| `hsd:icon` | no | The shape's own icon. Without one it shows the package's. | `hsd:icon "calendar"` |
| `hsd:metadataShape` | no | A shape the metadata of each document must fit, such as a required title. | `hsd:metadataShape :BookDetails` |
| `rdfs:comment` | recommended | What the shape is for, up to 500 characters. ShapeHub keeps it with the version, and agents read it in `get_shape` and as the JSON Schema `description`. Without one the check gives the hint `no_description`. | `rdfs:comment "A book a person owns or wants to read."` |
| `hsd:instance` | no | A thing of this shape that the package publishes for everyone to link to. See [Shared instances](#shared-instances). | `hsd:instance book:hardcover` |
| `skos:example` | recommended | A sample document of the shape. See [Examples](#examples). Without one the check gives the hint `no_example`. | `skos:example :Book-example` |
| `hsd:skill` | no | A skill with rules for this shape. See [Skills](#skills). | `hsd:skill :lending-books` |

Published packages hold data shapes. A file kind, a shape with `hsd:mediaType`, is refused for now.

## On a property

| Term | Required | Meaning | Example |
| --- | --- | --- | --- |
| `a hsd:Property` | yes | This node is a property. | `:Book-name a hsd:Property` |
| `rdfs:label` | recommended | The property's name in the JSON of a document. Without it, `hsd:name` counts, then the end of the address, such as `Book-name`. | `rdfs:label "name"` |
| `hsd:path` | yes | The predicate it is stored as. Reuse a schema.org one where it fits. | `hsd:path schema:name` |
| `hsd:minCount` | no | The fewest values. `1` makes it required. Without it, the property is optional. | `hsd:minCount 1` |
| `hsd:maxCount` | no | The most values. Without it, any number, written as a list in JSON. | `hsd:maxCount 1` |
| `hsd:datatype` | one of these four | A literal of this datatype. | `hsd:datatype xsd:string` |
| `hsd:enumeration` | | One of the members of a choice list. | `hsd:enumeration :ReadingState` |
| `hsd:uri` | | The address of another document, not embedded. | `hsd:uri true` |
| `hsd:class` | no | With `hsd:uri`: the class of the document a link may point at. A link to a document of another class is refused with [`LINK_TARGET`](../../reference/errors/#shape-violations), when it is in the same storage and the app may read it. | `hsd:class book:Binding` |
| `hsd:nodeShape` | | A node embedded in the document, checked against that shape. | `hsd:nodeShape :Chapter` |
| `hsd:oneOf` | | An embedded node that fits one of the shapes listed, each with its own `hsd:targetClass`. Name them with commas. A publish refuses a list in brackets, `( :Chapter :Interlude )`, with `invalid_package`. | `hsd:oneOf :Chapter, :Interlude` |
| `hsd:minLength` | no | For text, the fewest characters. `1` refuses an empty value. | `hsd:minLength 1` |
| `hsd:searchable` | no | `"value"` or `"text"`: apps and agents can search by this property. See [Searchable fields](#searchable-fields). | `hsd:searchable "text"` |
| `rdfs:comment` | recommended | What the property holds, up to 500 characters. It becomes the property's `description` in the JSON Schema. | `rdfs:comment "The title on the cover."` |

A property's name, a choice list's name and a member's short name start with a letter or `_` and hold only letters, digits, `.`, `_` and `-`, at most 100 characters, such as `dueDate`, `cook_time` or `WantToRead`. The name is a key or value in JSON and in the code `hypersona pull` generates, so a publish refuses `@id`, `ex:title` or `due date` with `invalid_package`.

The datatypes the check knows are `xsd:string`, `xsd:boolean`, `xsd:dateTime`, `xsd:decimal`, `xsd:double`, `xsd:float`, `xsd:integer`, and the bounded integers `xsd:long`, `xsd:int`, `xsd:short`, `xsd:byte`, `xsd:nonNegativeInteger`, `xsd:positiveInteger`, `xsd:nonPositiveInteger`, `xsd:negativeInteger`, `xsd:unsignedLong`, `xsd:unsignedInt`, `xsd:unsignedShort` and `xsd:unsignedByte`. The TypeScript type generator supports fewer: the [TypeScript SDK reference](../../reference/typescript-sdk/) lists them.

## Searchable fields

Apps and agents can [search a kind by its fields](../../apps/search/), but only by the properties its package marks. Mark what people look things up by, and leave out private text and long text: a search covers only the first 10,000 characters of a document's marked text.

```turtle
:Book-name a hsd:Property ;
    rdfs:label "name" ;
    hsd:path schema:name ;
    hsd:datatype xsd:string ;
    hsd:searchable "text" .

:Book-finished a hsd:Property ;
    rdfs:label "finished" ;
    hsd:path schema:endDate ;
    hsd:datatype xsd:date ;
    hsd:searchable "value" .
```

| Mark | A search finds it by | Works on |
| --- | --- | --- |
| `"value"` | The whole value, or a range of a date or a number | Any property with plain values, links or a choice list |
| `"text"` | The words in it | `xsd:string` and `rdf:langString` |

A shape has at most six `"value"` and two `"text"` marks, with those it inherits from shapes in the same package. A property has one mark, and an embedded node or an `hsd:oneOf` property has none. A publish refuses a mark that does not fit with `invalid_package`, and the message names the property.

To mark a property of a package you already published, [publish a new version](../new-version/). Its marks also cover the documents saved with older versions of the same major. The title in a document's metadata is searchable without a mark.

## On a choice list

| Term | Required | Meaning | Example |
| --- | --- | --- | --- |
| `a hsd:Enumeration` | yes | This node is a choice list. | `:ReadingState a hsd:Enumeration` |
| `rdfs:label` | recommended | The list's name. | `rdfs:label "ReadingState"` |
| `hsd:member` | yes | Each allowed value, as an address. | `hsd:member book:WantToRead, book:Reading, book:Finished` |
| `rdfs:comment` | no | What the list is for, up to 500 characters. | `rdfs:comment "Where a book is in its reading."` |
| `hsd:name` on a member | recommended | The member's short name, which a document writes. Without it, `rdfs:label` counts, then the end of the member's address. | `book:WantToRead hsd:name "WantToRead"` |
| `skos:prefLabel` on a list or a member | no | The label people read, up to 80 characters, one per language. Without it, `rdfs:label` counts, then the short name. | `skos:prefLabel "Want to read"@en, "Wil ik lezen"@nl` |
| `skos:definition` on a list or a member | no | What it means, up to 500 characters, one per language. Without it, `rdfs:comment` counts. | `skos:definition "On the pile, not started."@en` |
| `skos:broader` on a member | no | The one wider choice of the same list it falls under. | `skos:broader book:Reading` |

A document gives a member by its short name or its full address. Both pass.

Hypersona stores the address, so give a member one without the version: a term of a public vocabulary, or one under the package, `book:WantToRead`. A member under the version, `:WantToRead`, gets another address in the next version.

Labels, meanings and wider choices only add words. A document still holds a member, and any member of the list passes. Where one text is shown, it is the English one, else the one without a language, else the first by language tag. `get_shape` gives them to agents as `choiceLists`. `{version address}/{Name}.concepts.jsonld` and `.ttl` hold a list as a SKOS concept scheme, with every choice in every language: [Show choices and use shared instances](../../apps/choices-and-instances/) reads it.

```turtle
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .

book:Rereading hsd:name "Rereading" ;
    skos:prefLabel "Reading again"@en, "Opnieuw aan het lezen"@nl ;
    skos:definition "Read before, and started again."@en ;
    skos:broader book:Reading .
```

## Shared instances

A shared instance is a thing your package publishes for everyone's documents to link to, such as a unit or a binding. Use a choice list for a fixed set of words, and shared instances for things with fields of their own. They are public and read-only, and an app needs no grant to read them.

```turtle
:Binding a hsd:Shape ;
    hsd:name "Binding" ;
    hsd:targetClass book:Binding ;
    hsd:property :Binding-name ;
    hsd:instance book:hardcover .

:Binding-name a hsd:Property ;
    rdfs:label "name" ;
    hsd:path schema:name ;
    hsd:datatype xsd:string ;
    hsd:minCount 1 ;
    hsd:maxCount 1 .

book:hardcover a book:Binding ;
    schema:name "Hardcover" .

:Book-binding a hsd:Property ;
    rdfs:label "binding" ;
    hsd:path book:binding ;
    hsd:uri true ;
    hsd:class book:Binding ;
    hsd:maxCount 1 .
```

- **Address.** Under the package, without the version: `https://shapehub.org/acme/bookshelf#hardcover`. People's documents hold that address, so it never changes. It answers 404 until Hypersona has reviewed the version, and then leads to the newest reviewed one. The files below work as soon as you publish.
- **Contents.** The check validates each instance as a document of its shape, which needs an `hsd:targetClass`. A write does not check that an instance it links to exists.
- **Label and description.** The label is `skos:prefLabel`, then `rdfs:label`, then the value of the field called `name`, then the end of the address: at most 80 characters. The description is `skos:definition`, then `rdfs:comment`: at most 500.
- **Limits.** 500 instances in a package, 200 statements in each. Many instances with many fields can reach the limit on what a package may be to compile first, which is `invalid_package`.
- **Reading them.** `{version address}/{Name}.instances.jsonld` and `.ttl` hold every instance of a shape. `get_shape` gives agents the first 100 of a shape as `instances`.

## Examples

An example is a sample document of a shape, written in the package as a node with its own address under the version. Write the nodes inside it as `[ ... ]`. A shape has at most 5 examples, each at most 200 statements.

```turtle
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .

:Book skos:example :Book-example .

:Book-example a schema:Book ;
    rdfs:label "A novel being read" ;
    rdfs:comment "A book with an author, in the Reading state." ;
    schema:name "Middlemarch" ;
    schema:author "George Eliot" ;
    book:readingState book:Reading .
```

Name each example with `rdfs:label`, at most 80 characters, and say what it shows with `rdfs:comment`, at most 500. They are not part of the sample document, unless the shape itself has a field with that path.

The check validates each example against its shape, as a document of that shape is checked when it is stored. An example that does not fit stops the publish with `example_does_not_fit`. `get_shape` returns each example with its `name`, its `description` and its `document`: JSON-LD with the shape's context, which an agent can pass as content to `create_resource`.

## Skills

A skill holds your rules and conventions for agents that work with a shape, beyond what a description says: which value to pick, what never to change, how to name things. It follows the [Agent Skills](https://agentskills.io/specification) format: a name, when to use it, and a Markdown body. Name it with `hsd:skill` on a shape, or on the package for rules that span its shapes.

```turtle
:Book hsd:skill :lending-books .

:lending-books a hsd:Skill ;
    hsd:name "lending-books" ;
    rdfs:comment "Use when a person lends a book or gets one back." ;
    hsd:instructions """Keep the book and set its state to Lent.
Never delete a book that is lent out.""" .
```

| Term | Required | Meaning |
| --- | --- | --- |
| `a hsd:Skill` | yes | This node is a skill. Its address starts with the version's address. |
| `hsd:name` | yes | The skill's name: lower-case letters, digits and single hyphens, at most 64. Unique in the package. |
| `rdfs:comment` | yes | When an agent uses the skill, at most 1,024 characters. |
| `hsd:instructions` | yes | The rules, in Markdown, at most 8 KB. |

A package has at most 10 skills. Like the rest of the version, a published skill never changes.

For now `get_shape` gives no skills to agents, yours included, so no agent gets rules for a shape through the MCP server. Anyone can read your skills at their address, and a skill never widens what an agent may do. Each skill is served as a `SKILL.md` file at `{version address}/skills/{name}/SKILL.md`, for tools that install skills.

## Point at another package

To embed or extend a shape of another package, use its full address. This package links a meeting to a book in `bookshelf`:

```turtle
@prefix shelf: <https://shapehub.org/acme/bookshelf@1.0.0#> .

:Meeting-pick a hsd:Property ;
    rdfs:label "pick" ;
    hsd:path schema:workFeatured ;
    hsd:nodeShape shelf:Book ;
    hsd:maxCount 1 .
```

## What the check answers

Errors stop a publish. Hints do not.

| Code | Kind | Meaning |
| --- | --- | --- |
| `invalid_package` | error | The Turtle does not parse, a shape's `rdfs:label` is too long or holds an invisible character, an `hsd:oneOf` is a list in brackets, the package is not one `hsd:Package` with a slug, a version and its contents, it holds more than 100 shapes or 100 choice lists, or its shapes link to each other in too many ways to compile. Remove links or split the package. |
| `invalid_slug` | error | The `hsd:slug` is not lowercase letters, numbers and single hyphens, at most 63 characters. |
| `invalid_version` | error | The `hsd:packageVersion` is not three numbers, such as `1.0.0`. |
| `wrong_package_iri` | error | The package address is not `https://shapehub.org/{your developer name}/{slug}`, or the address the package was first published at, `{base}/shapes/{your developer name}/{slug}`. |
| `no_path` | error | A property has no `hsd:path`, so none of its values would be stored or checked. |
| `iri_outside_package` | error | A shape, property or list address does not start with the version's address. |
| `shape_iri_not_its_name` | error | A shape's address does not end in its `hsd:name`. |
| `file_kind_not_open` | error | A shape has `hsd:mediaType`. |
| `does_not_fit` | error | The package cannot be compiled to a context and a schema. The message says why. |
| `kind_changed` | error | Within one major version, a shape changed its class or the shape it extends. |
| `newly_required` | error | Within one major version, a property is required now and was optional or did not exist in the published version before. |
| `required_removed` | error | Within one major version, a property that the published version before requires is gone. |
| `no_longer_required` | error | Within one major version, a property that the published version before requires is optional now. |
| `type_changed` | error | Within one major version, a property holds another type than in the newest published version that has it, or a choice of shapes lost one. |
| `path_changed` | error | Within one major version, a property has another `hsd:path` than in the newest published version that has it. |
| `became_a_list` | error | Within one major version, a property that held one value may hold several. |
| `no_longer_a_list` | error | Within one major version, a property that could hold several values may hold one. |
| `min_length_raised` | error | Within one major version, a property has a first or a higher `hsd:minLength`. |
| `removed_in_same_major` | error | Within one major version, a shape of the published version before is gone. |
| `builds_on_withdrawn` | error | The package extends or points at a shape of a [withdrawn version](../versions/#when-hypersona-withdraws-a-version). Use another version of it. |
| `version_exists` | error | That version is published. |
| `description_too_long` | error | A description of a shape, property, choice list, choice or shared instance has more than 500 characters. |
| `example_not_a_node` | error | An example is not a node of the package with its own address under the version, or has no statements. |
| `example_too_large`, `too_many_examples` | error | An example has more than 200 statements, or a shape more than 5 examples. |
| `example_name_too_long` | error | An example's `rdfs:label` is over 80 characters. |
| `example_does_not_fit` | error | An example does not fit its shape. The message names what is missing or wrong. |
| `choice_label_too_long` | error | A label of a choice list or a choice has more than 80 characters. |
| `several_choice_texts` | error | A choice list or a choice has two labels or two meanings in one language. |
| `invalid_broader` | error | A choice has more than one `skos:broader`, one outside its own list, or falls under itself. |
| `instance_not_a_node` | error | A shared instance's address does not start with the package's address without a version, or it has no statements. |
| `instance_does_not_fit` | error | A shared instance does not fit its shape, or has another class. |
| `instance_named_twice` | error | One shape names the same instance at two addresses of the package. |
| `instance_label_too_long`, `instance_too_large`, `too_many_instances` | error | A label over 80 characters, more than 200 statements in one instance, or more than 500 instances in the package. |
| `invalid_skill`, `too_many_skills` | error | A skill lacks its name, its `rdfs:comment` or its instructions, two skills share a name, or the package has more than 10. |
| `too_many_packages`, `too_many_versions` | error | 20 packages per developer name, 50 versions per package. |
| `too_many_bytes` | error | The versions under the developer name, drafts included, would hold more than 5 MiB. |
| `too_much_work` | error | The versions under the developer name, drafts included, would take too much work to compile together. Remove links between shapes, or replace a large draft with a smaller one. |
| `too_many_drafts` | error | The developer name has 10 drafts. Release one or replace one first. A check does not report it; saving a new draft does. |
| `choice_removed_in_same_major` | hint | Within one major version, a choice of the published version before is gone. What people saved with it does not pass this version: keep it, or raise the major version. |
| `instance_removed_in_same_major` | hint | Within one major version, a shared instance of the published version before is gone, and links to it lead nowhere: keep it, or raise the major version. |
| `no_target_class` | hint | A shape has no `hsd:targetClass`. |
| `no_description` | hint | One or more shapes have no `rdfs:comment`. |
| `no_example` | hint | One or more shapes have no `skos:example`. |

A request to ShapeHub can also be refused for another reason than what the package holds. The problem body then has a `code` such as one of these:

| Status | Code | Meaning |
| --- | --- | --- |
| `401` | `invalid_token` | No publish key, or one that was stopped or has ended. |
| `403` | `developer_name_required` | The account has no developer name yet. Pick one in the developer area first. |
| `403` | `developer_name_reserved` | The developer name is the name of a package that ships with Hypersona, so nothing can be published under it. |
| `404` | `no_such_version` | You have no draft or version at that address. |
| `413` | `package_too_large` | The package file is over 1 MiB. |
