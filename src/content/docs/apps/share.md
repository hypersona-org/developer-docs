---
title: "Share with other people"
description: "Look a person up by their handle, ask the person to share something with them on a Hypersona page, and open what other people share with your person."
mode: how-to
verified:
  commit: 8657cc2c40e59de6c211c1acda232fced7c2044e
  evidence: "Read in code and in the engineering server reference at this commit (Linked Web Storage: an app asks its person to share; OAuth: a visit through a share, what is shared with a person for an app, the shares an app started; the permission to use what people share). Ran in the server's tests: ShareRequestsTest, ShareSheetApiTest, SharedVisitTest, SharedChangeTest, SharedAddRemoveTest, PeopleSharingOffTest. The SDK's findHandle, client.share, shareOutcome, client.sharedWithMe, client.sharedByMe and session.visit ran in the SDK's tests (sharing.test.ts) against a fixture (hypersona-org/sdk PR 38, THU-1178). Handle lookup by WebFinger checked on https://app.hypersona.org, 27 Dec 2026. Not run end to end against production for this page."
---

People can share a document, a folder or kinds of data with another person on Hypersona. Your app can start that for the person and open what others share with them. Hypersona always asks the person first: your app proposes, the person confirms on a Hypersona page, and nothing is shared until they do.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the developer preview.

## 1. Look a person up by their handle

A handle is the name a person picked to be found by, such as `@sam`. `findHandle` asks the server's WebFinger endpoint and answers `undefined` when no one shows that handle.

```js
import { findHandle } from '@hypersona-org/sdk'

const found = await findHandle('@sam', { issuer: 'https://app.hypersona.org' })
// found?.handle is '@sam', found?.subject 'acct:sam@hypersona.org'; undefined when nobody uses it
```

Use it to show "@sam is on Hypersona" while the person types. A handle is for showing: it can change, so never use it to tell people apart. Your app never gets an email address, and Hypersona never writes to anyone your app picks.

## 2. Ask the person to share

`client.share` posts an access request to the person's own storage and answers the Hypersona page to send them to.

```js
const state = crypto.randomUUID()
const started = await client.share({
  things: [{ item: pageUrl }],          // or { collection: folderUrl }, or { kinds: [shapeIri] }
  to: '@sam',                           // leave out to let the person type it on the page
  change: true,                         // suggests "can change"; the person decides
  returnTo: 'https://myapp.example/',   // one of your registered redirect addresses, spelled exactly
  state,
})
sessionStorage.setItem('share-state', state)
location.assign(started.approval)
```

What you can share depends on what your own grant can read. Name 1 to 20 things. A thing your grant cannot read refuses the whole request with `404`, the same answer whatever the reason. Kinds are shape IRIs, best by major version (`https://shapehub.org/hypersona/todo@1#Todo`). Each person and app can have at most 5 requests open and 30 an hour; more answers `429` with `Retry-After`. The page works for about 10 minutes.

On the page the person sees your app's name, what it asks to share and with whom. They can change the person, take things off and pick "can look" or "can change". Adding and removing in a shared folder is something only the person switches on.

## 3. Read the way back

After Share or Cancel the person lands on `returnTo` with `outcome`, your `state` and `iss`. `shareOutcome` reads them and throws when `iss` or `state` is not yours:

```js
import { shareOutcome } from '@hypersona-org/sdk'

const back = shareOutcome(location.href, { issuer: 'https://app.hypersona.org', state: sessionStorage.getItem('share-state') ?? undefined })
if (back?.outcome === 'sent') toast('Shared. They see it once they accept.')
```

The way back says only the outcome. Who it went to and what was shared stay on Hypersona.

`client.sharedByMe()` lists the shares your app started, newest first, each with its things and `rights` (`look`, `change`). `to` is there only when the person kept the handle your app filled in. The list does not say whether the other person accepted, and an entry leaves it 44 days after it was sent.

## 4. Open what others share with your person

The person decides whether your app sees what people share with them, on the connect screen ("Include what people share with you?") or on your app's page in Hypersona. Your app cannot ask for it. To show the step again, send the person through connect with `prompt=consent`.

```js
const { permission, shared } = await client.sharedWithMe()
for (const entry of shared) {
  // entry.storage, entry.from?.handle, entry.things: { scope: 'item' | 'collection' | 'kinds', ... }
}
```

`permission` is `false`, with an empty list, until the person allows it. The list holds only what your own grant can read. A collection or a single thing may carry a `title`, at most 200 characters, written by another person: show it as text only, and have a fallback, since it is often absent. A single thing names its `kinds`, so your app can tell what it is.

To read or change a shared thing, open the other storage with a visit token. `session.visit(storage)` trades your access token for a short visit token and trades again before it lapses:

```js
import { createClient } from '@hypersona-org/sdk'

const visit = createClient({ storage: entry.storage, auth: session.visit(entry.storage) })
const page = await visit.lws.read(entry.things[0].item)
```

Every request is checked again, so a share that is stopped, a permission turned off or a grant that ended closes the next read. A thing that is not shared answers `404`. A change answers `403` unless the person who shares gave the right to change and your own grant lets you change that kind. The metadata of a shared document stays closed, so keep what a visitor needs to see, like a title, in the document itself.

## Errors

- `403` on `client.share`: sharing is off on the server, or the token is not your app's own grant token.
- `access_denied` from `session.visit(...).fresh()`: the person has not let your app see what is shared with them.
- `invalid_target`: the address is no other person's storage.
- `invalid_grant`: your app's own grant ended. Connect again.
