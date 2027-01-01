---
title: "Grants and consent"
description: "A grant records what one app or agent may do in one persona, kind by kind. How the person gives it, what it allows, and why taking it back works on the next call."
mode: explanation
verified:
  commit: d99cf4c4ba7f89c09059460f825c952be1133839
  evidence: "Read in code at this commit: grants per client and persona with read, create, modify and delete per shape; 404 for kinds the grant leaves out and 403 for a missing action; kinds that extend a kind (and the sensitive exception for Memory); a grant covering a whole major version; approvals that only add; a later connect that only adds (THU-815, ConsentFlowTest.aLaterSmallerAskOnTheConnectScreenAddsAndTakesNothingAway, ran at hypersona-app 1015bda); the grant read on every call; an app's asked kinds must stay switched on while an agent's may be switched off (ConnectView.vue, ConsentFlowTest per server.md). Ran in the server's consent, grant and permission tests at earlier commits, as recorded on the former Permissions page. The @ form of shape IRIs is served at this commit (server.md, Shapes). 27 Dec 2026: sharing between people is on in production since 26 Dec (thundr-be/infra 98); that https://app.hypersona.org/.well-known/webfinger answers 400 without a resource, and not 404, ran on 27 Dec. Read in code at app 8.5.0: SharedPermission, SharedReads (the grant needs the permission to see what people share)."
---

An app or agent can do only what the person gave it: in one persona, for the kinds of data they chose, and for each kind only the actions they allowed (see, add, change or delete). The record of that choice is a **grant**. An agent that works in several personas has a grant in each. Everything else on this page follows from one more fact: the server reads the grant on every request, so what the person did not give is not there for the client, and what they take back is gone on the next call.

<figure class="hs-illustration hs-diagram">
  <img class="hs-on-light" src="../../illustrations/permissions-grant-light.png" width="720" height="267" alt="A grant for Claude in the persona Personal. To-dos: see, add and change are on, delete is off. Notes: see is on, add, change and delete are off. Images: not given, so for Claude your images are not there.">
  <img class="hs-on-dark" src="../../illustrations/permissions-grant-dark.png" width="720" height="267" alt="A grant for Claude in the persona Personal. To-dos: see, add and change are on, delete is off. Notes: see is on, add, change and delete are off. Images: not given, so for Claude your images are not there.">
</figure>

## The person approves on Hypersona, never in your app

Your app asks; Hypersona asks the person. When your app connects, it names the kinds it needs by their shapes and the actions it wants on them. Hypersona shows the consent screen: your app's name and logo, whether Hypersona has reviewed it, the persona it will use, and what the app asks for. An app gets all of it or nothing: if the person switches off a kind the app asked for, the screen waits until it is on again.

An agent is different. A known agent such as Claude names no kinds, so its screen starts with seeing the persona's kinds switched on and sensitive kinds off, and the person can switch any of them off. On a persona that holds nothing yet, it starts with seeing and adding to-dos instead.

An app that connects again, for example another part of the same app, asks only for what that part needs. What the person allows then is added to the grant, and nothing it already gave is taken away: an app that may see, add, change and delete notes and later asks only to see them keeps all four. Taking an action away is done on the Apps & assistants page.

Nothing your app or the server does can make or widen a grant on its own. It changes only when the person approves something or turns something off. [Connect with Hypersona](../../apps/connect/) shows the request from the app's side.

## Each kind gets its own actions

A kind is a [shape](../../shapes/): a to-do, a note, an image. For each one the grant holds up to four actions.

| The person allows | The grant stores | The app or agent can |
| --- | --- | --- |
| See | `read` | Read documents of the kind and find them in lists and searches. |
| Add | `create` | Create new documents of the kind. |
| Change | `modify` | Replace or edit documents of the kind, and their metadata. |
| Delete | `delete` | Delete documents of the kind. |

The actions are separate, so an app can be allowed to add to-dos without seeing the ones already there. Change and delete only reach what the app can see: a client changes or deletes only what it may read.

A grant on a kind covers every version of that shape with the same first number. An app that asked for `todo@1.5.0#Todo` also sees a to-do saved as 1.4.0 or 1.0.0. A version 2.0.0 would be a new kind that the person approves apart. [Versions](../../shapes/versions/) explains why.

## What the person did not give is not there

For an app that may see to-dos and nothing else, a note answers `404 Not Found`, exactly like a document that does not exist. A folder listing shows the to-dos and leaves the note out. The app cannot tell whether the person keeps notes at all.

That is deliberate: a `403 Forbidden` would tell the app that something is there. Folders are the exception, so every connected client can find its way around, but inside them it sees only the documents its grant covers. A write the grant does not allow answers `403`, because the app already knows what it tried to write.

A grant never crosses from one persona to another. A token for one persona is refused on another persona's addresses. What other people share with the person is a permission of its own: an app sees it only when the person allows that too. [Sharing between people](../sharing/) explains it.

## A kind covers the kinds that extend it

A shape can extend another. A note is a Markdown file with a more specific meaning, and so is an agent skill. A grant on Markdown files therefore covers notes and agent skills, for the same actions. It never works upward or sideways: a grant on notes does not reach other Markdown files.

<figure class="hs-illustration hs-diagram">
  <img class="hs-on-light" src="../../illustrations/permissions-inherit-light.png" width="720" height="296" alt="You let Claude see Markdown files. Claude can see a Markdown file, a note and an agent skill, because a note and a skill are Markdown files. Claude cannot see a memory: Memory is sensitive, so you must approve Memory itself.">
  <img class="hs-on-dark" src="../../illustrations/permissions-inherit-dark.png" width="720" height="296" alt="You let Claude see Markdown files. Claude can see a Markdown file, a note and an agent skill, because a note and a skill are Markdown files. Claude cannot see a memory: Memory is sensitive, so you must approve Memory itself.">
</figure>

Memory is the exception. It extends Markdown file, but it is marked sensitive, so a grant on Markdown files does not reach it. An app sees memories only when the person approved Memory by name. The consent screen says what a kind includes before the person approves, for example "Includes notes and agent skills."

## The token points at the grant, so changes work at once

Your app's access token does not list what it may do. It names the persona and the app, and points at the grant, which the server reads on every request. So when the person turns your app off, or switches off one kind, the very next request is refused, with the token your app already holds. Nothing waits for a token to expire.

## An agent asks for more with a link

When an agent asks for something its grant does not cover, its tool call fails with a link to pass to the person, such as "Open this link to let Claude change this data in Personal." What the person approves on that page is added to the grant. Nothing is taken away, and nothing they did not approve is added.

<figure class="hs-illustration hs-diagram">
  <img class="hs-on-light" src="../../illustrations/permissions-approval-light.png" width="720" height="170" alt="Before: Notes, see. Claude asks to add notes and you approve Add. After: Notes, see and add. Nothing else changes.">
  <img class="hs-on-dark" src="../../illustrations/permissions-approval-dark.png" width="720" height="170" alt="Before: Notes, see. Claude asks to add notes and you approve Add. After: Notes, see and add. Nothing else changes.">
</figure>

[When an agent asks for more](../../agents/approval-links/) shows the exchange, and [Errors](../../reference/errors/#denial-codes) lists every refusal and its code.

The person, signed in to their own account, is the one reader no grant limits: they read and write the whole store of each of their personas.
