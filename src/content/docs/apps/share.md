---
title: "Share with other people"
description: "Look a person up by their handle, and ask the person to share something with them on a Hypersona page."
mode: how-to
verified:
  commit: 8657cc2c40e59de6c211c1acda232fced7c2044e
  evidence: "Read in code and in the engineering server reference at this commit (Linked Web Storage: an app asks its person to share; OAuth: a visit through a share, what is shared with a person for an app, the shares an app started; the permission to use what people share). Ran in the server's tests: ShareRequestsTest, ShareSheetApiTest, SharedVisitTest, SharedChangeTest, SharedAddRemoveTest, PeopleSharingOffTest. The SDK's findHandle, client.share, shareOutcome, client.sharedWithMe, client.sharedByMe and session.visit ran in the SDK's tests (sharing.test.ts) against a fixture (hypersona-org/sdk PR 38, THU-1178), released in SDK 0.16.0, which this site pins; the review of PR 38 ran the built package against the real server (find a handle, share an item, a collection and kinds, both lists; the visit there ran with a client the server knows as an assistant, and an app's visit is refused until the next app release, so this page leaves it out). Handle lookup by WebFinger checked on https://app.hypersona.org, 27 Dec 2026: 200 without an Origin; with an Origin the answer carries Access-Control-Allow-Origin twice (`<origin>,*`), which browsers refuse, fix planned for app 8.7.0. Not run end to end against production for this page. Updated 28 Dec 2026: findHandle from a web page. The hosted service on 8.7.0 answers a handle lookup with one Access-Control-Allow-Origin header, for a registered and for any other origin (ran with curl, not in a browser). The part on what others share moved to its own page. Updated 31 Dec 2026: the state of a share, how long it stays in the list, and when the list names the other person were read in the engineering reference and in code at v8.8.0 (ShareInvites.WAITS); waiting and accepted were read from a local server of that version in the review of this change. Updated 1 Jan 2027 for SDK 0.21.0: sharedByMe answers state and more (read in its types and skill, hypersona-org/sdk PR 144, whose tests ran against a fixture); to only for the handle the app filled in. Updated 2 Jan 2027 for SDK 0.22.0: shareRecipients (hypersona-org/sdk PR 157, its tests ran against a fixture). Ran on 1 Jan 2027 on a local server built from main between 8.9.0 and 8.10.0, in Chromium, with the SDK built from that pull request and two people who had connected before: the question on the connect page, permission and to after a yes and after a no, the older share that stays without to, no second question at a plain start. Not run against the hosted service, whose metadata says share_recipients_supported (ran, 2 Jan 2027)."
---

People can share a document, a folder or kinds of data with another person on Hypersona. Your app can start that for the person. Hypersona always asks the person first: your app proposes, the person confirms on a Hypersona page, and nothing is shared until they do. [Sharing between people](../../understand/sharing/) explains why.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the beta.

## 1. Look a person up by their handle

A handle is the name a person picked to be found by, such as `@sam`. `findHandle` asks the server's WebFinger endpoint and answers `undefined` when no one shows that handle.

```js
import { findHandle } from '@hypersona-org/sdk'

const found = await findHandle('@sam', { issuer: 'https://app.hypersona.org' })
// found?.handle is '@sam', found?.subject 'acct:sam@hypersona.org'; undefined when nobody uses it
```

Use it to show "@sam is on Hypersona" while the person types. A handle is for showing: it can change, so never use it to tell people apart. Your app never gets an email address, and Hypersona never writes to anyone your app picks.

Hypersona does not say more when nobody uses a handle, and a share to such a handle only waits. So when `findHandle` answers `undefined`, ask the person to check the spelling.

## 2. Ask the person to share

`client.share` posts an access request to the person's own storage and answers the Hypersona page to send them to.

```js
const state = crypto.randomUUID()
const started = await client.share({
  things: [{ item: pageUrl }],          // or { collection: folderUrl }, or { kinds: [shapeIri] }
  to: '@sam',                           // leave out to let the person type it on the page
  change: true,                         // suggests "can change"; the person decides, and the page may offer looking only
  returnTo: 'https://myapp.example/',   // one of your registered redirect addresses, spelled exactly
  state,                                // required: a new random value for each share
})
sessionStorage.setItem('share-state', state)
location.assign(started.approval)
```

What you can share depends on what your own grant can read. Name 1 to 20 things. A thing your grant cannot read refuses the whole request with `404`, the same answer whatever the reason. Kinds are shape IRIs, best by major version (`https://shapehub.org/hypersona/todo@1#Todo`). Each person and app can have at most 5 requests open and 30 an hour; more answers `429` with `Retry-After`. The page works for about 10 minutes.

On the page the person sees your app's name, what it asks to share and with whom. They can change the person and take things off. For now the page offers looking only, so everything is shared to look at, also when your app suggested change.

## 3. Read the way back

After Share or Cancel the person lands on `returnTo` with `outcome`, your `state` and `iss`. `shareOutcome` reads them and throws when `iss` is not your server or `state` is not the one you kept, also when you kept none, so a link somebody made up is never taken for the person's answer. Use the kept state up and clear the address bar before you read it, so a reload does not say "Shared" again:

```js
import { shareOutcome } from '@hypersona-org/sdk'

const back = new URL(location.href)
if (back.searchParams.has('outcome')) {
  const state = sessionStorage.getItem('share-state')
  sessionStorage.removeItem('share-state')
  history.replaceState(null, '', back.pathname)
  try {
    if (shareOutcome(back.href, { issuer: 'https://app.hypersona.org', state })?.outcome === 'sent') toast('Shared. They see it once they accept.')
  } catch {
    // Not this person's answer: say nothing.
  }
}
```

The way back says only the outcome. Who it went to and what was shared stay on Hypersona.

## 4. Show what your app shared

`client.sharedByMe()` lists the shares your app started, newest first:

```js
const { permission, shared, more } = await client.sharedByMe()
for (const { to, state, things } of shared) {
  const who = to ? `@${to.handle}` : 'someone else'
  // state is 'waiting' or 'accepted'; each thing has its rights
}
```

- `to` is there when the person kept the handle your app filled in, for as long as the other person shows that handle. Have words for a share without it, such as "Shared with someone else". To see the handles the person picks themselves, [ask for them](#see-who-the-person-shares-with).
- `state` says whether the other person accepted. Someone who said "Not now" stays `waiting`, so do not show that as "not seen yet". A share to someone who accepted one from this persona before is `accepted` at once.
- `things` are what was shared, each with its `rights`: `look`, `change`, and `add` and `remove` in a folder shared whole.
- `more` is `true` when the oldest shares were left out. A share that is missing may then still be running.

Read the list again whenever you show it: it is the same on every device, also when the person confirmed and never came back through `returnTo`. A share that was accepted stays in the list until it is stopped. One that nobody accepted leaves it 14 days after it was sent.

### See who the person shares with

When your app shows who things are shared with, set `shareRecipients` on the session, next to the kinds your app asks for:

```js
const session = new OAuthSession({
  issuer: 'https://app.hypersona.org',
  clientId: CLIENT_ID,
  redirectUri: REDIRECT_URI,
  access: { datatypes: [TODO], actions: ['read'], purpose: 'Show your to-dos' },
  shareRecipients: true,
})
```

The connect page then asks the person whether your app may see who they share with from it. The switch starts off. `permission` in `client.sharedByMe()` says whether they allowed it.

- **What a yes gives.** `to` is there for every handle the person shares with from your app, from then on. Shares they sent before stay without it. So does a share to an email address.
- **People who connected before.** They see the question the next time your app sends them to the connect page. `session.start({ review: true })` takes them there, also when they said no before.
- **Your app does not show who things are shared with.** Leave `shareRecipients` out, and the connect page asks nothing about it.

Over HTTP, add `"share_recipients": true` to the entries of `authorization_details` in a [pushed request](../../reference/oauth/#pushed-authorization).

To list and open what other people share with your person, see [Open what others share](../shared-with-you/).

## Errors

- `403` on `client.share`: sharing is off on the server, or the token is not your app's own grant token.
