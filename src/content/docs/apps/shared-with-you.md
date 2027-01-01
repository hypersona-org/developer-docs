---
title: "Open what others share"
description: "List what other people share with your person, trade your token for a short one on their storage, and read the shared things there."
mode: how-to
verified:
  commit: 89f308c2
  evidence: "Ran on 28 Dec 2026 against an instance of v8.7.0 (89f308c2) with @hypersona-org/sdk 0.17.1 and a registered app: sharedWithMe, session.visit, shape with and without anywhere, list, read, in and lws.list, with a folder and a single to-do shared by another person; then with the app not reviewed (invalid_grant), without the permission (access_denied), with the app's own storage (invalid_target), after one share stopped (404 and gone from the list) and after the grant ended (invalid_grant). The server's SharedVisitTest ran on the same version. The access token was issued in the test and not through a sign-in. The 300 seconds, the refusal of a search by fields and of a change were read in code. The words on the connect page were read in the engineering reference. That every persona of a person lists the same shared thing, each after the person allowed the app there, ran in a temporary test on the same version. Not run against the hosted service, which has 8.7.0 since 28 Dec 2026. Updated 30 Dec 2026 for asking in the request (THU-1430), merge only once that server release is live and this site pins the SDK that has sharedWithMe: the field, the step that shows only for an app that asks and what stays for a person who allowed it before ran in the server tests SharedPermissionScreensTest and AuthorizationDetailsParseTest, and the SDK option in its own test/oauth.test.ts; not run against an instance."
---

Show your person the to-dos, notes or folders that other people share with them, next to their own. The things stay in the other person's storage: your app lists them, gets a short token for that storage, and reads them there.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the beta. To start a share from your app, see [Share with other people](../share/), and to ask for something that is not shared yet, see [Ask for access to someone's thing](../ask-for-access/).

## Before you start

- A signed-in `session` whose grant lets your app read the kinds you want to show. See [Connect with Hypersona](../connect/).
- Your app is [reviewed](../review/). Until then this works for you and the people you invited to your app, and for nobody else.

## 1. Ask the person

Set `sharedWithMe` on the session, next to the kinds your app asks for:

```js
const session = new OAuthSession({
  issuer: 'https://app.hypersona.org',
  clientId: CLIENT_ID,
  redirectUri: REDIRECT_URI,
  access: { datatypes: [TODO], actions: ['read'], purpose: 'Show your to-dos' },
  sharedWithMe: true,
})
```

The connect page then has the step "Include what people share with you?". It starts on no, and only the person's answer counts. They can change it later on your app's page in Hypersona.

- **Your app does not show what others share.** Leave `sharedWithMe` out, and the connect page asks nothing about it.
- **People who connected before.** They are not asked again by themselves. Offer a button that runs `session.start({ review: true })`, which shows the connect page with the step. Who allowed it before keeps it.

## 2. List what is shared

```js
const client = createClient({ storage: connection.storage, auth: session })
const { permission, shared } = await client.sharedWithMe()
```

`permission` is `false`, with an empty list, until the person allows it. The list holds only what your own grant can read, one entry for each storage:

```json
{"storage": "{base}/p/{otherId}/storage",
 "from": {"handle": "noor"},
 "things": [
  {"scope": "item", "item": "{base}/p/{otherId}/r/2af96c4b-c5c7-4167-bbdf-36dbeb533d76",
   "kinds": ["https://shapehub.org/hypersona/todo@1#Todo"], "title": "Book the ferry"},
  {"scope": "collection", "collection": "{base}/p/{otherId}/r/c41883da-1bbb-4696-8c55-71f7c0a4d8c9"}]}
```

| Scope | What is shared | Fields |
| --- | --- | --- |
| `item` | One document | `item`, `kinds`, often `title` |
| `collection` | A folder with what is in it | `collection`, often `title`, and `kinds` when only those kinds in it are shared |
| `kinds` | Everything of these kinds | `kinds` |

- **Who shares.** `from.handle` is the handle that person shows now, without the `@`. It is missing when they hide it. Show it, but tell people apart by `storage`, because a handle can change.
- **Titles.** Another person wrote the `title`, at most 200 characters. Show it as text only, and have a fallback for when it is missing.

## 3. Open the other storage

Pass `session.visit(storage)` as the `auth` of a second client. It trades your token for one on that storage, and trades again before that one ends:

```js
const theirs = createClient({ storage: entry.storage, auth: session.visit(entry.storage) })
const todos = await theirs.shape(todoShape, { anywhere: true })
```

An app that [works in several personas](../several-personas/) uses the entry's own `persona.visit(storage)`. People share with the person, so every persona can list the same thing: show it once.

Keep `anywhere: true`. Without it, `shape()` looks for the folder your app keeps its to-dos in, which it may not see on another person's storage, and throws a `404`.

## 4. Read the shared things

```js
await todos.list()                       // every to-do shared from this storage
await todos.read(thing.item)             // one shared document
await todos.in(thing.collection).list()  // the to-dos in one shared folder
```

You read what is both shared with the person and covered by your own grant. Anything else on that storage answers `404`, as if it does not exist. A sensitive kind, such as a memory, is never shared this way.

Hypersona checks every request again. When the other person stops sharing, the next read is a `404` and the thing leaves the list, so read the list again whenever you show it, and drop what is no longer there. For now people share to look, so show these things without ways to change them.

## Over HTTP

1. Ask with `"shared_with_me": true` in an entry of `authorization_details`, in a [pushed request](../../reference/oauth/#pushed-authorization). To show the step to someone who is connected already, add `prompt=consent`.

2. Read the list with your own access token:

   ```shell
   curl -H "Authorization: Bearer $TOKEN" "$BASE/p/$PERSONA/shared-with-me"
   ```

   ```json
   {"permission": true, "shared": […]}
   ```

3. Trade the token for one on the storage of an entry:

   ```shell
   curl -X POST "$BASE/oauth/token" \
     --data-urlencode 'grant_type=urn:ietf:params:oauth:grant-type:token-exchange' \
     --data-urlencode "subject_token=$TOKEN" \
     --data-urlencode 'subject_token_type=urn:ietf:params:oauth:token-type:access_token' \
     --data-urlencode "resource=$OTHER_STORAGE" \
     --data-urlencode "client_id=$CLIENT_ID"
   ```

   The access token in the answer lasts at most 300 seconds, and never longer than the one you traded. There is no refresh token: trade again.

4. Read with the new token. `GET` a shared document or folder at its address, or find the things of a kind with a [type search](../../reference/lws/#type-index-and-type-search) on `{base}/p/{otherId}/types/search`. Search by kind only: a [search by fields](../search/) is refused there.

## If the trade is refused

`session.visit` throws an `OAuthError`, and the token endpoint answers `400`, with one of these codes:

| Code | Meaning | What to do |
| --- | --- | --- |
| `access_denied` | The person has not let your app see what others share. | Hide the shared part, or offer to show the step again. |
| `invalid_grant` | Your app's access ended, or your app is not reviewed and this person is not one of the people you invited. | Ask the person to connect again, or get your app reviewed. |
| `invalid_target` | `resource` is not the storage of another persona. | Use the `storage` of the entry as it is. |
| `invalid_request` | The token has ended, or it is not your app's own access token for the person's storage. | Refresh the token of the connection and trade that one, not one you got from a trade. |

A trade succeeds also when nothing on that storage is shared. The reads then answer `404`.
