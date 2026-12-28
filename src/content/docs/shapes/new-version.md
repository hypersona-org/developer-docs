---
title: "Publish a new version"
description: "Change a published shape package: pick a minor or a major version, read what the check says changed, and know what people must approve again."
mode: how-to
verified:
  commit: 9305ab1ad20dd8a52f3b2e1fd6dec6a66b9e2cdb
  evidence: "Ran on 24 Nov 2026 against a local server of this commit with the bookshelf package of the tutorial: a 1.1.0 that adds an optional isbn (fine, 'added Book.isbn'), one that also makes author required (fine, with the hint newly_required), and one that changes the class of Book (refused, kind_changed). Grant coverage across a major version was read in code and in GrantVersionsTest. Not run on staging. On 4 Dec 2026 the shape and package addresses were changed to ShapeHub's own, https://shapehub.org (THU-860): read in code, and ran in ShapeHubOwnHostTest and the SDK tests against a test server. Not run against the hosted service, where shapehub.org answers once its DNS record and the release with THU-860 are live. On 12 Dec 2026 the Your shapes button became New version, and Continue for a package with a draft (Figma v190, THU-1081, app pull request 942): read in code and ran in packages.test.ts and YourShapesBrowserTest against a test server; this pull request merges once that release is live. On 6 Dec 2026 the command line's output changed to a first line with a mark, details under it and a Next line (THU-931): that format ran in shapes-cli.test.ts, project-cli.test.ts and term.test.ts, and against app.hypersona.org for init, search, add, update and pull; the example lines on this page are written in that format, not captured from the hosted service. On 26 Dec 2026 the outputs of check and publish were taken again (the check of 1.1.0 against 1.0.0): hypersona-app main (107f5d65) answered in a server test, and the command line built from the v0.15.0 tag of the SDK printed those answers, with the production address put in. Not run against the hosted service. On 23 Dec 2026 the check on required properties changed from a hint to an error (THU-781, codes required_removed, no_longer_required, newly_required, type_changed and removed_in_same_major): ran in PackagePublishingTest against a test server; in release 8.6.0. On 25 Dec 2026 what the editor keeps and refuses (THU-1289): ran in NewVersionBrowserTest and PackagePublishingTest of the server. On 27 Dec 2026 the hints choice_removed_in_same_major and instance_removed_in_same_major ran on a test server of hypersona-app v8.6.0. On 28 Dec 2026 path_changed, became_a_list, no_longer_a_list and min_length_raised were added, live since v8.7.0: ran in PackagePublishingTest against a test server. Not run against the hosted service."
---

A published version never changes, so a change is a new version. Pick the number by two questions. Would a person who approved the old version think they approved this one too? Do the apps that use the old version keep working? If both are yes, raise the minor version. If not, raise the major version.

`{base}` is `https://app.hypersona.org`.

## Pick the version number

| Change | Version | What people do |
| --- | --- | --- |
| Add or take out an optional property, add a choice, fix a label | Minor, such as 1.0.0 to 1.1.0 | Nothing. A grant on the kind covers every version with the same first number. |
| Take out a required property, make a property required, make a required property optional, add a required property, give a property another type, take out a shape, rename a shape, change its class or the shape it extends, take a choice out of a choice list, add personal details of a new sort, give a property another meaning | Major, such as 1.0.0 to 2.0.0 | Approve it on its own. It is a new kind, and your app asks for it. |

[Versions](../versions/) explains the rule.

## Make the change

1. Copy the package file, and change the version in two places: `hsd:packageVersion`, and the `:` prefix that every shape, property and list address starts with.

   ```turtle
   @prefix : <https://shapehub.org/acme/bookshelf/1.1.0#> .
   ...
       hsd:packageVersion "1.1.0" ;
   ```

   In the Developer area, choose **New version** on the package's row in Your shapes instead: the editor does both. A package whose next version is already a draft shows **Continue** there.

   The editor writes a new file, and keeps the settings it does not show on the map. When it would lose anything else your file says, such as a field's label in another language, it does not open the version and says what it would lose. Change the file instead.

2. Make your change. This one adds an optional ISBN:

   ```turtle
   :Book a hsd:Shape ;
       ...
       hsd:property :Book-name, :Book-author, :Book-state, :Book-isbn .

   :Book-isbn a hsd:Property ;
       rdfs:label "isbn" ;
       hsd:path schema:isbn ;
       hsd:datatype xsd:string ;
       hsd:maxCount 1 .
   ```

3. Check it. The check compares it with the version before:

   ```shell
   npx hypersona check bookshelf.ttl
   ```

   ```text
   ✓ bookshelf 1.1.0 is fine
     It would be published at https://shapehub.org/acme/bookshelf@1.1.0
     Against 1.0.0:
       + Book.isbn

   Next: hypersona publish publishes it
   ```

4. Read every hint before you publish, because you cannot take a published version back yourself. A hint does not stop the publish. Most name what people and agents will miss, such as a description. Two are a reason to raise the major version:

   - `choice_removed_in_same_major`: a choice is gone, so what people saved with it does not pass this version.
   - `instance_removed_in_same_major`: a shared instance is gone, so links to it lead nowhere.

   Put it back, or raise the major version.

5. Publish it:

   ```shell
   npx hypersona publish bookshelf.ttl
   ```

## If the check refuses it

- **`kind_changed`.** You changed a shape's class or the shape it extends within the same major version. A grant on `Book` covers every 1.x version, so this needs a new major version, such as `2.0.0`.
- **`newly_required`.** A property is required now, and in the newest published version before this one it was optional or did not exist. Documents written for that version would not pass. Make it optional, or raise the major version.
- **`required_removed`.** A property that version requires is gone, and apps count on it. A renamed property counts as one gone and one new. Put it back, or raise the major version.
- **`no_longer_required`.** A property that version requires is optional now. An app written for it cannot read a document without the property, and may fail to load a whole list. Make it required again, or raise the major version.
- **`type_changed`.** A property holds another type than before, such as text where it held a number, or a choice of shapes lost one. This also counts for a property you took out earlier and bring back. Give the new one another name, or raise the major version.
- **`path_changed`.** A property has another `hsd:path`, so apps do not find what is stored under the new one. Use the earlier path again, or raise the major version. A path that starts with the version's address changes with every version: put your own terms at the package's address without a version, such as `https://shapehub.org/acme/bookshelf#readingState`. If an earlier version already has such a path, keep that path as it is.
- **`became_a_list`, `no_longer_a_list`.** A property held one value and may now hold several, or the other way round. Put the earlier `hsd:maxCount` back, add a new property, or raise the major version.
- **`min_length_raised`.** A property asks for a longer text than before. Documents with a shorter text would not pass. Put the earlier `hsd:minLength` back, or raise the major version.
- **`removed_in_same_major`.** A whole shape is gone, and apps that use it count on it. A renamed shape counts as one gone and one new. Put it back, or raise the major version.
- **`iri_outside_package`.** An address still starts with the old version. Change the `:` prefix too.
- **`version_exists`.** That version is published. The answer names the next patch version.

## After you publish

- Your app keeps working on the old version. A document keeps the shape it was saved with, and an app on 1.0.0 reads a 1.1.0 book and ignores the `isbn`.
- If your app edits documents that other apps write, move it to the newest version you know. An app on 1.0.0 does not know the `isbn`, so it cannot show it, let a person change it, or check it.
- Generate the types again from the new version's files, as in [step 6 of the tutorial](../first-package/#6-generate-types-for-your-app).
- ShapeHub lists the new version for everyone after Hypersona reviews it.
