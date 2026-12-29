---
title: "Publish a shape package"
description: "Publish your own kinds of data under your developer name: with the hypersona command line or the GitHub Action, in the browser editor, from an agent, or over the HTTP API. Anyone can use a version at once, and ShapeHub lists it after review."
mode: how-to
verified:
  commit: 06137dbc052f9966c7abc9693cde3ffa0badad45
  evidence: "The first version 1.0.0 and the output of init (THU-823): ran on 29 Dec 2026 with SDK 0.18.1 from npm. That a range does not name a draft while a published version fits it (THU-823): ran in DraftBesideRangeTest on a test server. The init command and its output, and the top-level check, publish --draft and release commands, ran or were read in hypersona help with SDK 0.3.0 on 2 Dec 2026. The draft section (publish --draft, release, PUT and PATCH of {base}/shapes/{developer}/{package}/{version}) was read in code and PackagePublishingTest and shapes-cli.test.ts ran on the branch that adds it (THU-773), not at this commit and not against staging. The Release button on the package page was run in DeveloperPackageView tests (packages.test.ts) and against a mocked server in a browser (THU-784), and hypersona status ran in shapes-cli.test.ts (THU-784), neither against staging. The rest was read in code at this commit: the package editor and drafts under /admin/developer/packages, the Publish keys screen, POST {base}/shapes/checks and POST {base}/shapes with a publish key, check_package and publish_package over MCP, the error codes and the limits (20 packages, 50 versions, 1 MiB, 10 keys). The publish key lifetimes (1, 7, 30, 90 or 365 days) ran in PublishKeyExpiryApiTest and the Vitest Publish keys tests on the branch that adds them (THU-783). PackagePublishingTest, PublishToolsTest, packageTurtle.test.ts and shapes-cli.test.ts ran in CI. The GitHub Actions section was read in hypersona-org/shapehub-action v1.0.0 (003d9bd), whose tests ran (37 pass), and its check ran with publish keys against production and staging on the Recall, Cookbook and Pulse pull requests; a draft and release through the action did not run. The curl call under the HTTP API was read, not run. Not run against staging for this page. The byte budget (5 MiB per developer name), the 10 drafts and the publish and check rates (THU-809) ran in PackagePublishingTest and RequestLimitTest on the branch that adds them. On 4 Dec 2026 the shape and package addresses were changed to ShapeHub's own, https://shapehub.org (THU-860): read in code, and ran in ShapeHubOwnHostTest and the SDK tests against a test server. Not run against the hosted service, where shapehub.org answers once its DNS record and the release with THU-860 are live. On 6 Dec 2026 the command line's output changed to a first line with a mark, details under it and a Next line (THU-931): that format ran in shapes-cli.test.ts, project-cli.test.ts and term.test.ts, and against app.hypersona.org for init, search, add, update and pull; the example lines on this page are written in that format, not captured from the hosted service. On 11 Dec 2026 a version's `listing` and the `{\"listing\": \"asked\"}` patch were added (THU-1032): read in code, and ran in PackagePublishingTest and DeveloperPublishTest on the branch that adds them, not against the hosted service. On 22 Dec 2026 the default address of check, publish, release and status, and the refusal when the manifest names another service, ran in shapes-cli.test.ts on the branch that adds them (THU-1235), not against the hosted service. Updated 21 Dec 2026: the 100 shapes, the 100 choice lists, the limit on what a package takes to compile and too_much_work ran in PackageWorkTest and PackagePublishingTest on the branch that adds them (THU-1207), not against the hosted service. Updated 24 Dec 2026: an ended key is deleted after 90 days, read in code and ran in PublishCredentialPurgeTest on the branch for THU-785; not on staging or production. Merge once that is live. On 28 Dec 2026 path_changed, became_a_list, no_longer_a_list and min_length_raised were added, live since v8.7.0: ran in PackagePublishingTest against a test server. Not run against the hosted service."
---

Publish a package when no shape on ShapeHub fits your data. Check [ShapeHub](../) first: a kind other apps already read is worth more than a new one.

Keep the package in your repository and publish it with the `hypersona` command line, from your computer or from a build with the GitHub Action. Both check the package and save it as a draft you can try, then release it when you say so. The browser editor and an agent are good for a first package, and the HTTP API is for builds that can use neither.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org`.

## Before you start

Pick your developer name. Open `https://app.hypersona.org/admin/developer`: the first visit asks for it. Later, **Developer profile** in the Developer section of the sidebar shows it, with who publishes your apps and packages. It is the `{developer}` in every address you publish, and it cannot change.

A version you publish lives at `https://shapehub.org/{developer}/{package}/{version}`. A shape in it is named in the `@` form, `https://shapehub.org/{developer}/{package}@{version}#{Name}`, such as `https://shapehub.org/ruben/recipes@1.0.0#Recipe`. Inside the package's Turtle, every IRI still starts with the version's address, `https://shapehub.org/ruben/recipes/1.0.0#`.

A package you published before ShapeHub had its own address keeps the address it has, `https://app.hypersona.org/shapes/{developer}/{package}`, for its next versions too: the terms its data is written with must not move. Its manifest has no `"address": "shapehub"` under `publish`, and that is how the command line knows. Both addresses name the same package everywhere.

## Publish from your terminal or a build

The command line, the GitHub Action and the HTTP API all use a publish key and wait for nobody.

### Make a publish key

Open Publish keys at `/admin/developer/publish-keys` and choose Make a publish key. Choose how long it works: 1, 7, 30 or 90 days, or 1 year. Copy the key, `hsp_...`: it is shown once. Every key ends; the list shows when, and marks a key in its last 7 days. An ended key leaves the list by itself 90 days later. Make a new one before it ends and replace the secret, since a build with an ended key is refused. A key can check and publish packages under your name, and cannot read or change anyone's data. Make one per build, so you can stop one without touching the others. An account holds up to 10.

### With the command line (recommended)

Describe the package under `publish` in `hypersona.json`. In a project without one, this writes the manifest and a first shape to edit:

```shell
npx hypersona init --publish recipes --developer <you>
```

```text
✓ Started the package recipes 1.0.0
  + hypersona.json
  + shapes/recipes.ttl

Next: describe your kinds in shapes/recipes.ttl, then run hypersona check
```

Run `npx hypersona init` in a terminal without flags and it asks for the package name and your developer name instead.

Then, with the SDK installed and the key in `HYPERSONA_PUBLISH_TOKEN`:

```shell
npx hypersona check            # checks the package, saves nothing
npx hypersona publish --draft  # saves or replaces the draft
npx hypersona release          # fixes the draft as the version
```

The same commands run in any build. The CLI sends the key to `https://app.hypersona.org`, or to the `https` address you name with `--base` or `HYPERSONA_BASE_URL`, and follows no redirect.

### With GitHub Actions (recommended)

Keep the key in a repository secret, `HYPERSONA_PUBLISH_TOKEN`. [hypersona-org/shapehub-action](https://github.com/hypersona-org/shapehub-action) runs the SDK's CLI for you. It checks the package on a pull request, saves it as a [draft](#try-a-version-as-a-draft-first) on a push to your default branch, and releases it on a tag that starts with `v`. A version that is already published is left alone.

```yaml
name: Shapes
on:
  push:
    branches: [main]
    tags: ['v*']
  pull_request:

permissions:
  contents: read

jobs:
  shapes:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - uses: hypersona-org/shapehub-action@v1
        with:
          base: https://app.hypersona.org
          publish-key: ${{ secrets.HYPERSONA_PUBLISH_TOKEN }}
          verify-bindings: true
```

`verify-bindings` checks after a release that the bindings you generated with `hypersona pull` match what ShapeHub serves. The step also takes `mode` (`check`, `draft`, `release` or `status` instead of `auto`), `manifest`, `working-directory` and `sdk-version`, and sets the outputs `mode`, `address` and `status`. The [action's README](https://github.com/hypersona-org/shapehub-action#readme) lists them all.

The key goes only to the `base` you name, which must be `https`, and the runner masks it in the log. A pull request from a fork gets no secrets, so the step sends nothing and passes.

### With the HTTP API

The command line and the action call two endpoints. Both take the package as `text/turtle` and the key as `Authorization: Bearer hsp_...`:

- `POST https://shapehub.org/checks` checks the package and saves nothing. It answers `200` with `ok`, each error and hint, and what changed against the previous version.
- `POST https://shapehub.org/` publishes the version at once. It answers `201` with its address.

```shell
curl --proto '=https' --fail-with-body \
  --header "Authorization: Bearer $HYPERSONA_PUBLISH_TOKEN" \
  --header 'Content-Type: text/turtle' \
  --data-binary @shapes/recipes.ttl \
  https://shapehub.org/checks
```

A check answers `200` also when the package has errors, so read `ok` in the answer, not only the status. Send the key only over `https` and follow no redirect. A draft is saved with `PUT` and released with `PATCH` of the version's address, as described under [Try a version as a draft first](#try-a-version-as-a-draft-first).

## Publish in the browser

1. Open Your shapes at `/admin/developer/packages` and choose New package.
2. Give the package a name and a version, such as `1.0.0`. Add shapes and their fields, and choice lists for fields with a fixed set of values. To point at a kind from another package, use Depend on another package.
3. Watch the Check panel. The editor checks the package as you type and lists each problem in plain words. Your work is kept as a draft in your account, so you can leave and come back.
4. Choose Publish. The version is live at its address.

To change a published package, open it in Your shapes and edit it as a new version.

## Publish from an agent

An agent connected [over MCP](../../agents/mcp/) can write a package for you:

1. The agent calls `check_package` with the package in Turtle. It changes nothing and answers with each error, each hint, and what changed against the previous version.
2. The agent calls `publish_package`. The answer is an approval link for you.
3. You open the link within 24 hours and approve. The agent calls `publish_package` again with the same package, and gets the address.

You approve every publish an agent asks for. Publishing is not part of any data grant.

## Try a version as a draft first

A published version never changes. To try a version before you fix it, publish it as a draft:

```shell
npx hypersona publish --draft
```

A draft sits at the address of its version, so your app uses the same shape addresses before and after. Only your own account can use a draft: your apps and agents read and write with it in your own storage. Name the draft by its exact version, `recipes@1.1.0#Recipe`: a range such as `recipes@1#Recipe` keeps naming your newest published version, so what already works is not touched. It is in no list, nobody else can store data with it or approve it for an app, and Hypersona does not review it. Its files can be read by anyone who has its address.

Run the command again to replace the draft. Data you stored stays. A document that no longer fits the new draft is refused the next time it is written, with the reason.

When the version is right, fix it:

```shell
npx hypersona release --package recipes --version 1.1.0
```

Or open the package under **Your shapes** in Hypersona: while its newest version is a draft, the page says so and has a **Release** button, which asks once before it fixes the version. The page also shows the command above, ready to copy.

To see where a version stands from the command line, run `npx hypersona status --package recipes --version 1.1.0`. It says whether the version is a draft or published and, for a published one, whether Hypersona has reviewed it. For a draft it also prints the command that releases it.

From then on it is a published version like any other. A version has a status, `draft` or `published`. A build can do the same without the command, with the publish key: `PUT` the file to the address of the version, `https://shapehub.org/{developer}/recipes/1.1.0`, to save or replace the draft, and `PATCH` that address with `{"status": "published"}` as `application/merge-patch+json` to fix it. Read the address with `Accept: application/json` to see the status. `POST https://shapehub.org/` on a version that holds your draft fixes it with the file it sends.

A good rhythm for a repository: publish a draft from pull requests and from your main branch, and fix the version when you release.

## The rules a package follows

- The package IRI is `https://shapehub.org/{developer}/{package}`, with your own developer name. Every shape and choice list IRI starts with `https://shapehub.org/{developer}/{package}/{version}#`. A package first published at `https://app.hypersona.org/shapes/{developer}/{package}` may keep that address.
- A version is three numbers, such as `1.0.0`, and a package name is lowercase letters, numbers and single hyphens.
- A published version never changes. Publishing the same version again is `409`, and the answer names the next patch version. A draft may be replaced until you fix it.
- Within one major version, a shape keeps its name, its class and the shape it extends, every shape and required property stays, a required property stays required, no property becomes required, and none gets another type or path, changes between one value and several, or asks for a longer text. [Versions](../versions/) says why.
- Published packages hold data shapes for now, not file kinds.
- A developer name holds up to 20 packages, a package up to 50 versions, and a file up to 1 MiB. All versions under one name, drafts included, hold up to 5 MiB, and a name has up to 10 drafts at a time.
- A package holds up to 100 shapes and 100 choice lists. One whose shapes link to each other in too many ways is refused as too much to compile: remove links, or split it.
- An account publishes, saves a draft or releases up to 10 times a minute and 60 times an hour, and checks up to 120 times a minute, all its publish keys together. Over that the answer is `429` with `Retry-After` in seconds. [Limits](../../reference/limits/) has every number.

A package can also carry a title (up to 60 characters), a description (up to 280), a category and an icon, which the catalogue shows. In Turtle they are `rdfs:label`, `rdfs:comment`, `hsd:category` and `hsd:icon` on the package node. Each shape can name its own icon with `hsd:icon` on the shape node; without one, it shows the package's icon. An icon is one of `tasks`, `calendar`, `contacts`, `groceries`, `recipes`, `health`, `trips`, `reading`, `notes`, `files`, `money`, `home`, `lists`, `tags`, `collections`, `documents`, `journal`, `places`, `photos`, `slides`, `readings`, `workouts`, `messages` and `people`.

## Who can use a version

- **While it is a draft:** only your own account.
- **At once:** anyone with its address. A write in any storage may declare its shapes, and is checked against them. A grant covers it when it names the exact shape IRI.
- **After Hypersona reviews it:** everyone, from ShapeHub. It shows in the catalogue and in the `shapes` tool, and a grant on the kind covers it with the other versions of the same major version.

Hypersona reviews a version only when you ask it to list it. The command line, the GitHub Action, the browser editor and an agent's publish ask when they release, so a version you release with them waits for review. An app that publishes kinds for you asks only when you turn that on; until then its kinds stay reachable by their address only.

Read the version's address with `Accept: application/json` to see where it stands: `listing` is `none` (nobody asked), `asked` (it waits for review) or `listed`. To ask for a released version, `PATCH` its address with `{"listing": "asked"}` as `application/merge-patch+json`, or send `{"status": "published", "listing": "asked"}` to release a draft and ask in one step. Asking again changes nothing, and an ask cannot be taken back. Asking for a draft without releasing it is `409` `version_is_draft`.
