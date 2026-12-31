---
title: "Sharing between people"
description: "A share lets another person look at something in your person's store without copying it. Who decides, what the other person's apps see, and what an app is never told."
mode: explanation
verified:
  commit: 2bef45ffef739e03ce16b0595233c8b3a8716c7d
  evidence: "Read in the engineering server reference and in code at v8.8.0, the version on the hosted service on 31 Dec 2026: handles and WebFinger, shares an app starts, asks for access, visits through a share, the permission to see what people share. The requests an app posts, and that a request for a thing that exists and one for a made-up address are answered alike, ran on 31 Dec 2026 in a temporary test on that version; the visits ran in SharedVisitTest for the page Open what others share. That the hosted service lets people share to look only was read in its deployment settings (share-rights is off in production). Not run end to end against the hosted service."
---

A share lets one person look at something that stays in another person's store. Nothing is copied or sent: the to-do, note or folder keeps its address and its owner, and the other person reads it there for as long as the share lasts. Compare a grant, which lets an app act for the person who gave it. A share is between two people.

```mermaid
flowchart LR
  noor[Noor] -->|shares a folder| share[Share]
  share -->|to look| sam[Sam]
  sam -->|grant| app[Sam's app]
  app -->|reads in Noor's store| folder[Noor's folder]
```

## The person decides, and an app can only propose

A person can share one document, a folder, or everything of some kinds, such as all their to-dos. They do it on Hypersona's own pages. Your app can fill in what to share and with whom, but the person confirms it on a Hypersona page, and until they do nothing is shared. The same holds the other way round: an app can fill in a question for access to something of someone else's, and its person decides whether to ask.

So an app cannot open a person's store to someone else by itself, whatever its grant covers.

## People find each other by handle

A handle is a name a person picks to be found by, such as `@noor`. It is what an app can fill in, and all it learns about the other person: no email address and no list of their personas. A person can change their handle or hide it, so show it, but never use it as a key. An app cannot fill in an email address, which keeps an app from making Hypersona write to people it picks. The person can type one on Hypersona's page.

## The other person's apps need both a share and a grant

When Noor shares her to-dos with Sam, Sam's apps do not see them right away. An app reads a shared thing only when all of these hold:

- Noor's share covers it.
- Sam's own grant to the app covers that kind. An app that may read Sam's to-dos and nothing else sees no shared notes.
- Sam let the app see what people share with them. That is a separate choice on the connect page.

The app then trades its token for a short one on Noor's store. Everything outside the share answers `404` there, as if it does not exist. Sensitive kinds, such as memories, are never shared this way, also not when they sit in a shared folder.

People share to look. Sam's app can show Noor's to-dos and cannot tick them off.

## Stopping works at once

Noor sees everything she shares on her Sharing page and can stop it there. Hypersona checks the share on every request, so the next read by Sam's app is a `404`. What the app kept of its own is beyond Hypersona's reach, so read shared things when you show them and drop what is no longer there.

## An app is not told what the other person did

After a share or a question your app hears only that its person confirmed or cancelled. It does not hear whether the other person accepted, whether a handle belongs to nobody, or whether the thing it asked for exists. Hypersona gives the same answer in each case, because any difference would tell a stranger something about a person who never agreed to that.

Three guides show how to build this: [share with other people](../../apps/share/), [open what others share](../../apps/shared-with-you/) and [ask for access](../../apps/ask-for-access/).
