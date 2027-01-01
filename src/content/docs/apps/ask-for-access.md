---
title: "Ask for access to someone's thing"
description: "When your person has the address of something another person keeps, let them ask that person for access on a Hypersona page."
mode: how-to
verified:
  commit: 2bef45ffef739e03ce16b0595233c8b3a8716c7d
  evidence: "The request, the answer, the way back after Ask, the 400 without an assigner and with a fragment, and the 201 for a made-up address ran on 31 Dec 2026 in a temporary test on v8.8.0, the version on the hosted service that day; the answers shown are the ones received, with example addresses. The code sample ran in Node 24 with SDK 0.19.0 against a stand-in for the server that gave the recorded answer. Cancel, the limits and the missing handle: AskSheetApiTest, and what the owner sees and may answer: AskAnswersApiTest, both read. The words on the pages were read in the engineering reference at v8.8.0. Not run end to end against the hosted service."
---

Someone sends your person the address of a to-do or a folder, and your app gets a `404` because it was never shared with them. Your app can fill in a question to the person who keeps it. Your person reads it on a Hypersona page and decides whether to ask in their name.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the beta.

## Before you start

- A signed-in `session` and a `client`. See [Connect with Hypersona](../connect/).
- The address of the thing, `{base}/p/{personaId}/r/{id}`, exactly as Hypersona wrote it: no fragment, no query and no slash at the end.
- The handle of the person who keeps it. The address does not say whose it is, so ask your person. Look the handle up with [`findHandle`](../share/#1-look-a-person-up-by-their-handle) before you post: a mistyped one gets the same answer as a good one, and then silence.

## 1. Post the question

The SDK has no call for this, so post the access request yourself. It goes to your **own** person's storage, not to the storage the thing is in.

```js
import { APPROVAL_RELATION, bearerFetch, linkWith } from '@hypersona-org/sdk'

const state = crypto.randomUUID()
const response = await bearerFetch(session, client.base)(`${client.base}/p/${client.persona}/access/requests`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/ld+json' },
  body: JSON.stringify({
    '@context': ['https://www.w3.org/ns/lws/v1', 'https://hypersona.org/ns/v1', 'https://www.w3.org/ns/lws/odrl/v1'],
    type: ['AccessRequest'],
    storage: `${client.base}/p/${client.persona}/storage`,
    returnTo: 'https://myapp.example/', // one of your registered redirect addresses, spelled exactly
    state,
    access: [{
      type: ['Request'],
      profile: 'https://www.w3.org/TR/lws10-odrl-profile/',
      permission: [{
        action: ['read'],
        target: { type: 'Asset', uid: thingUrl }, // a folder: { type: 'AssetCollection', source: folderUrl }
        assigner: 'acct:noor@hypersona.org',      // the person who keeps it
      }],
    }],
  }),
})
if (response.status !== 201) throw new Error((await response.json()).detail)
sessionStorage.setItem('ask-state', state)
location.assign(linkWith(response.headers.get('Link'), APPROVAL_RELATION))
```

The answer is `201`, and says that the person still has to act:

```json
{"code": "confirmation_required",
 "detail": "Nothing is asked yet. Send the person to the address in the Link header with rel https://hypersona.org/ns#approval: they confirm or cancel there.",
 "expires": "2026-12-31T19:39:08.231Z"}
```

The page works for 10 minutes. It shows your app's name, the address and the handle. Your person needs a handle too, because that is who the other person sees asking. Without one the page offers to add it.

## 2. Read the way back

After Ask or Cancel the person lands on `returnTo` with `outcome`, `state` and `iss`, as after a share. Read it with `shareOutcome`, the way [Share with other people](../share/#3-read-the-way-back) shows, with the state you kept under `ask-state`. The outcome `sent` means your person asked. Say that, and promise nothing: "You asked @noor. If they accept, it shows up under what people share with you."

## 3. Show it once it is shared

Your app is not told what became of the question. When the other person accepts, the thing is shared with your person, and it appears in `client.sharedWithMe()` if your app may see what people share and may read that kind. [Open what others share](../shared-with-you/) shows how to list and read it.

The question may also reach nobody. People get such questions only after they switched on "People may ask me for access" on their Sharing page, which is off until they do. The answer to your post does not say that a handle is nobody's or that the thing does not exist: both get the same `201`. After "Not now", the same question from the same person is not shown again for 30 days.

## If the post is refused

| Status | Cause | What to do |
| --- | --- | --- |
| `400` | `detail` says what is written wrongly, such as a missing `assigner` or an address with a fragment | Correct the request |
| `401` | The token ended, or you posted to the other person's storage | Post to your own person's storage. If the token ended for good, ask the person to connect again |
| `429` | Too many questions, see [Limits and quotas](../../reference/limits/#request-rates) | Wait for `Retry-After` seconds |

[Access requests](../../reference/access-requests/) lists every field.
