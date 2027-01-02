---
title: "Let people choose a persona"
description: "A persona is a separate store, and a credential for one persona cannot open another. An account can hold several personas and switch between them in the web app. An app can name the persona it wants when it connects."
mode: explanation
verified:
  commit: d040094309edeb7e880d9ea4e98486a0a11005dd
  evidence: "SDK: persona remember and ask, start options and persona-changed ran in packages/sdk test/oauth.test.ts against the fake OP. Which persona an app gets: read in code with the THU-421 server change and ran in PersonaChoiceFlowTest (hint, resource, prompt=none, consent and select_account, Continue, another account's persona refused). Read in code at this commit with the change that lets an account add personas (THU-300). Ran SeveralPersonasTest on that change: an approved session adds and renames its own personas, names are unique within the account ignoring case, two accounts may each have a Work persona, a waiting account is refused, and another account's persona is HTTP 404 on the admin, overview, activity and Apps & assistants paths. The list of personas under the persona in use: read in code at 8.5.0, and ran in AdminMenuBrowserTest on desktop and phone (THU-1258). On 26 Dec 2026 a storage as login_hint ran in Chromium with SDK 0.15.0 in Folio and in Chronicle, against service version 8.5.0, for an account with two personas: after the session ended, Connect again led back to the persona that was in use. Updated 26 Dec 2026 for the switch to one identifier per person (HYPERSONA_OP_SUBJECT=person, THU-384), merge and release only once it is on in production: read in code at hypersona-app v8.5.0 (ConsentTokens, TokenSubjects, PersonaHintTest); not run against production. An app with a connection in several personas ran on 29 Dec 2026 against a local server of v8.7.1; see the evidence of the page on it."
---

People keep work and home apart with personas, and your app fits in with no extra work: the person picks a persona when they connect, and the SDK remembers it. A persona is a separate identity with a separate store, and the server enforces that separation.

```mermaid
flowchart LR
  account[Account] --> personaA[Persona]
  personaA --> storeA[Its store]
  other[Another persona] --> storeB[Its store]
  personaA -. no access .-> storeB
```

## A credential opens exactly one persona

Every token of an app is for one persona: a storage token names that persona's storage as its audience, `{base}/p/{personaId}/storage`. The token's subject is the person, `{base}/cid/o/{personId}`, and it is the same whichever persona they pick. So keep what your app stores under the storage address, not under the subject. A signed-in session belongs to the account that owns the persona.

- A signed-in person who asks for another persona's path gets HTTP 404. The answer does not reveal whether that persona exists.
- A token for one persona, sent to another persona's path, is refused with HTTP 401.

A grant goes from a persona to a client, never to another persona. So one persona's documents stay out of another's reach, unless the person shares them with someone on a page of Hypersona.

## An account holds several personas

When an account is approved, Hypersona creates its first persona, Personal, and its store. After that the person adds more personas in the web app with **New persona**, up to three in all, and can rename any of them. Each new persona gets a store of its own.

- A name is unique within the account. Capitals and spaces around the name make no difference, so `Work` and ` work ` are the same name. Another account may have a persona with the same name.
- Renaming changes only the name. Apps and agents keep their access.
- An account that is waiting for approval or paused cannot add or rename personas: HTTP 403.

The web app shows one persona at a time. Its name stands at the top of the menu, or at the top of the page on a phone, and opens the list of all their personas. Overview, Activity and Apps & assistants then show that persona only.

## Which persona an app gets

When an account has more than one persona, the person picks the persona for an app, and the app can ask for one. The rules:

- An app can name a persona with `login_hint`: the address of its storage from an earlier connection, `{base}/p/{personaId}/storage`, or its identifier, `{base}/cid/{personaId}`. Use it to sign in again after a session ends, or to switch to a persona the person picked before. A `resource` that is one persona's storage counts the same way.
- A named persona, or the only persona, that already allows the app connects without a page, when the app's redirect address is on the web (`https://`).
- An app on the person's own computer, one whose redirect address is `localhost`, `127.0.0.1`, `[::1]` or any other address that is not `https` (Claude Code and other native agents), always gets a page with one click to continue. Any program on that computer could listen on such an address, so the person confirms it is the app they expect (RFC 8252, section 8.6).
- Otherwise Hypersona shows a page. When exactly one persona already allows the app, the person continues with one click. When several do, the person picks one. When none does, the person chooses a persona and what it shares.
- A hint for a persona the person does not own is ignored. The app sees the same page as without a hint, so it cannot learn which personas exist.

`prompt=none` asks for an answer without any page: the app gets a code, or `login_required`, `consent_required`, `account_selection_required`, or `interaction_required` for an app on the person's computer that would otherwise continue with one click. `prompt=select_account` always shows the persona choice, for a "switch persona" button. See [OAuth endpoints and tokens](../../reference/oauth/) for the parameters.

On the page each persona shows how many things it holds, so the person can tell them apart.

## An app that shows several at once

An app that puts Work and Personal side by side can ask for several in one approval. The person switches on the personas it may use, and the app gets a separate connection, with tokens of its own, in each. [Work in several personas](../several-personas/) builds one with the SDK.

## In an app with the SDK

`OAuthSession` from `@hypersona-org/sdk` does this for an app that names no `resource`. By default it remembers the persona of the last connection and sends the address of its storage as `login_hint`, so a person whose token expired comes back to the same persona. `start({ persona: 'ask' })` is the switch persona button, and `<hypersona-connect persona="ask">` is the same as a button. When the new connection is for another persona, the session fires `persona-changed`: the app then drops what it kept from the earlier persona. `persona: 'ask'` on the session asks every time, for a shared device. See [TypeScript SDK](../../reference/typescript-sdk/#oauth-helpers).

[Personas and accounts](../../understand/personas/) explains the model.
