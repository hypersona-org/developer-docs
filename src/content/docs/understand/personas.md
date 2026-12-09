---
title: "Personas"
description: "A persona is the identity an app or agent acts as, and it owns one store. Why apps see a persona and never the account, and how several personas keep contexts apart."
mode: explanation
verified:
  commit: d99cf4c4ba7f89c09059460f825c952be1133839
  evidence: "Read in code at this commit: an account owns personas, each with one storage root; the token subject is {base}/cid/{personaId}; a consent token for another persona is 401 and another persona's path is 404 for a session or owner key (server.md, Linked Web Storage); a grant names one persona; login_hint suggests one. The preview's persona limit is on the Developer preview and Limits pages."
---

A persona is the identity an app or agent acts as, and it owns one store of data. It works like a profile in a browser: one person, several profiles, each with its own history and its own sign-ins. The difference is that a persona's data is not tied to any app. When an app goes, the persona and its data stay.

```mermaid
flowchart LR
  person[Person] --> account[Account]
  account --> work[Persona: Work]
  account --> home[Persona: Personal]
  work --> s1[Store]
  home --> s2[Store]
  app[Your app] -->|acts as| home
```

## Apps see the persona, never the account

The person signs in to Hypersona with an **account**, by email code or with Google. The account is only for signing in. Apps and agents never see it, and they never learn the person's email address from Hypersona.

What an app gets is a persona. Its token names the persona as the subject, written `https://app.hypersona.org/cid/<persona id>`, and its requests reach that persona's store at `https://app.hypersona.org/p/<persona id>/`. A new account starts with one persona, named Personal.

## Several personas keep contexts apart

A person can keep several personas, such as Work and Personal. Each one has its own store, its own list of connected apps and agents, and its own activity. Nothing crosses between them:

- A grant names one persona. Connecting the same app to a second persona is a second approval.
- A token for one persona is refused on another persona's addresses, so an app connected to Work never reads Personal.

## The person picks the persona when they connect

The consent screen asks which persona your app may use. Your app does not choose it, and it does not need to: from then on its session is for that one persona. An app can suggest one with a hint, and it can send the person back to pick another. [Let people choose a persona](../../apps/choose-a-persona/) shows both.
