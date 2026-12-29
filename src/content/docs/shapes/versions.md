---
title: "Versions"
description: "A published version never changes. A person's approval covers every version with the same first number, so a minor version keeps the kind what it was, and anything else takes a new major version."
mode: explanation
verified:
  commit: 06137dbc052f9966c7abc9693cde3ffa0badad45
  evidence: "That a range does not name a draft while a published version fits it (THU-823): ran in DraftBesideRangeTest on a test server. Read in code at this commit: immutable versions (409 version_exists), grant coverage across a major version, 0.x counted as one major, the kind_changed check on class and extends, and the hints removed_in_same_major, newly_required and no_target_class. PackagePublishingTest ran in CI. Not run against staging for this page. The @ form (THU-782): read in code, ShapeAtFormTest ran locally. On 4 Dec 2026 the shape and package addresses were changed to ShapeHub's own, https://shapehub.org (THU-860): read in code, and ran in ShapeHubOwnHostTest and the SDK tests against a test server. Not run against the hosted service, where shapehub.org answers once its DNS record and the release with THU-860 are live. On 23 Dec 2026 the check on required properties changed from a hint to an error (THU-781, codes required_removed, no_longer_required, newly_required, type_changed and removed_in_same_major): ran in PackagePublishingTest against a test server; in release 8.6.0. Not run against the hosted service. When Hypersona withdraws a version (THU-827): read in code, ran in WithdrawnVersionTest and WithdrawVersionApiTest. Updated 27 Dec 2026 at hypersona-app v8.6.0: the hints for a choice and an instance that are gone, ran on a test server; that another path and many values stand in the list of changes, and a new minimum length nowhere, ran in the review of this change; the comparison that skips a withdrawn version was read in code. On 28 Dec 2026 path_changed, became_a_list, no_longer_a_list and min_length_raised were added, live since v8.7.0: ran in PackagePublishingTest against a test server. Not run against the hosted service."
---

A version of a shape package is fixed once it is published. Until then it can be a [draft](../publish/#try-a-version-as-a-draft-first), which only its developer's account uses and which may still change. A document that declares `todo@1.0.0` keeps meaning the same thing for as long as it exists, whatever the package does next. A change is a new version, with new shape IRIs.

## Name a version, a minor or a major

A shape IRI names its version after an `@`, as npm names a package version:

| IRI | Names |
| --- | --- |
| `https://shapehub.org/hypersona/todo@1.5.0#Todo` | Version 1.5.0, exactly. |
| `https://shapehub.org/hypersona/todo@1.5#Todo` | The newest 1.5.x. |
| `https://shapehub.org/hypersona/todo@1#Todo` | The newest 1.x. |

A document that declares `todo@1.5#Todo` or `todo@1#Todo` is saved under the newest version that name takes at that moment, so it keeps meaning one version. A draft does not count while a published version fits the range, for its developer either: write with a draft by its exact version. A search for things of `todo@1.5#Todo` finds the things saved under any 1.5.x version, and `todo@1#Todo` those under any 1.x. The files of a version answer at the same address: `https://shapehub.org/hypersona/todo@1.5.0/Todo.schema.json`, the whole package as `package.ttl` or `package.jsonld`, and `https://shapehub.org/hypersona/todo@1.5/...` redirects to the newest 1.5.x.

The older form `https://shapehub.org/hypersona/todo/1.5.0#Todo` names the same version as `todo@1.5.0#Todo`. Things saved with it stay valid, and a search in the `@` form finds them. A search in the slash form finds that one version only. Use the `@` form in new code: the SDK writes it.

A shape also keeps the address it had before ShapeHub got its own: `https://hypersona.org/shapehub/todo@1.5.0#Todo` names the same version as `https://shapehub.org/hypersona/todo@1.5.0#Todo`, and `https://app.hypersona.org/shapes/{developer}/{package}@1.0.0#Kind` the same as `https://shapehub.org/{developer}/{package}@1.0.0#Kind`.

Stored data can hold either spelling and either address, so never compare shape IRIs as text. The SDK has two checks:

- `sameVersion(a, b)`: the same exact version, in either spelling and at either address. `todo@1.5.0#Todo` and `todo/1.5.0#Todo` are the same version.
- `samePackage(a, b)`: two package addresses that name one package, such as `https://shapehub.org/hypersona/todo` and `https://hypersona.org/shapehub/todo`.
- `compatibleWith(a, b)`: the same shape of the same package within one major version, which is what an approval covers. `todo@1.3.0#Todo` and `todo@1.5.0#Todo` are compatible, and `todo@1#Todo` is compatible with every 1.x. It compares names only, so a shape that extends another does not count.

## An approval covers a major version

When a person lets an app use to-dos, they approve a kind of data, not one file of rules. So a grant on a shape covers every version with the same first number: approving `todo` 1.0.0 also approves 1.1.0 and 1.4.0. Versions `0.x` count as one major version.

That keeps people from re-approving an app every time a package adds a field. It also puts a promise on the package author: a minor version must not turn the kind into something the person did not approve, and must not break the apps that use it.

## What a minor version may change

- **Same first number (1.0.0 to 1.1.0):** the kind stays what it was. Add or take out an optional property, fix a label, add a choice.
- **New first number (1.0.0 to 2.0.0):** anything that changes what a person would think they approved, or that breaks an app. Taking out a required property, making a property required, making a required property optional, adding a required property, giving a property another type, taking out or renaming a shape, taking a choice out of a choice list, changing a shape's class or the shape it extends, adding personal details of a new sort, or giving a property another meaning. So does a tighter or wider check, such as a longer `hsd:minLength`, one value that becomes several or the reverse, or another `hsd:path`.

A new major version is a new kind. An app asks for it, and the person approves it on its own.

## What Hypersona checks

Hypersona refuses a version that keeps a shape's name but changes its class or the shape it extends within the same major version (`kind_changed`). It also refuses one that takes out a required property (`required_removed`) or makes it optional (`no_longer_required`), or that requires a property which was optional or did not exist (`newly_required`). It compares with the newest published version before it that is not withdrawn, not with your drafts. For `kind_changed` a withdrawn version still counts. Taking out an optional property is fine, because no app can count on it. It refuses a property that holds another type than before (`type_changed`) and a version without one of the shapes (`removed_in_same_major`) as well.

Four more changes to a property are refused:

- **Another `hsd:path` (`path_changed`).** An app on the earlier version does not find what is stored under the new path.
- **One value that may become several (`became_a_list`).** Such an app expects one value.
- **Several values that may be only one (`no_longer_a_list`).** A document that holds several does not pass the new version, so an app that moves to it cannot save a change to that document.
- **A first or higher `hsd:minLength` (`min_length_raised`).** The same happens to a document with a shorter text.

Not everything is refused. A choice or a shared instance that is gone gives a hint only (`choice_removed_in_same_major`, `instance_removed_in_same_major`). A lower limit on several values, such as 5 that becomes 3, gives no hint either: it only stands in the list of what changed, which `hypersona check` prints. Each of these can break an app or a saved document.

Meaning is yours to judge too. Whether a new property holds personal details of a new sort, or an old one now means something else, is the author's call. When in doubt, use a new first number.

## When Hypersona withdraws a version

Hypersona can withdraw a published version of a developer's package, for example because it breaks the content rules, copies another package or can harm people's data, or because you ask for it. That is about new things only. What people saved with it stays theirs to keep and export, and apps with access keep reading and changing it.

- **New things are refused.** A write that starts to declare the version is `422` with the violation kind [`SHAPE_WITHDRAWN`](../../reference/errors/#shape-violations). Its message names the version to use when there is one. A newer version with the same first number needs no new approval.
- **Ranges move on.** `recipes@1#Recipe` names the newest 1.x that is not withdrawn, so an app that writes with a range needs no change while one is left.
- **It leaves ShapeHub's lists.** At the version's address a person reads when and why it was withdrawn and which version to use. The JSON-LD context is still served there, because saved documents name it. The other files answer `410`.
- **Packages that build on it keep working.** A new package or version cannot build on it (`builds_on_withdrawn`).

If it is your package, you get an email with the reason, and your package's page shows it. Publish a new version that fixes it: it is no longer refused for what the withdrawn one had, so it may take out what was wrong, as long as each shape keeps its class and what it extends. Or write to [report@hypersona.org](mailto:report@hypersona.org) if you disagree. Hypersona can put a version back, and then everything works as before.

## Old and new clients side by side

Apps on different minor versions share the same documents. An app on an older version reads a newer document, and ignores the properties it does not know. When it saves that document, it can drop them: an app on `todo` 1.3.0 that saves a tagged 1.4.0 to-do does not keep its tags. If your app edits documents others write, read them with the newest version you know, and keep what you do not understand.

[The to-do shape, version by version](../#the-to-do-shape-version-by-version) shows one package growing this way.
