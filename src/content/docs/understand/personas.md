---
title: "Personas"
description: "A persona is the identity an app or agent acts as, and it owns one store. Why apps act as a persona and never as the account, and how several personas keep contexts apart."
mode: explanation
verified:
  commit: d99cf4c4ba7f89c09059460f825c952be1133839
  evidence: "Read in code at this commit: an account owns personas, each with one storage root; the token subject is {base}/cid/{personaId}; a consent token for another persona is 401 and another persona's path is 404 for a session or owner key (server.md, Linked Web Storage); a grant names one persona; login_hint suggests one. The preview's persona limit is on the Developer preview and Limits pages. Updated 26 Dec 2026 for the switch to one identifier per person (HYPERSONA_OP_SUBJECT=person, THU-384), merge and release only once it is on in production. Read in code at hypersona-app v8.5.0 (server.md, Who a token's subject is: one identifier per person for every app and every persona); not run against production. An app with a connection in several personas ran on 29 Dec 2026 against a local server of v8.7.1; see the evidence of the page on it."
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

## Apps act as the persona, never as the account

The person signs in to Hypersona with an **account**, by email code or with Google. The account is only for signing in. Apps and agents cannot open it, and they never learn the person's email address from Hypersona.

What an app gets is a persona. Its token opens that persona's store, at `https://app.hypersona.org/p/<persona id>/`, and no other. The token also carries an identifier for the person, written `https://app.hypersona.org/cid/o/<person id>`. That address holds no name or email address, and does not say which personas the person has. A new account starts with one persona, named Personal.

## Several personas keep contexts apart

A person can keep several personas, such as Work and Personal. Each one has its own store, its own list of connected apps and agents, and its own activity. Nothing crosses between them:

- A grant names one persona. An app that works in two of them has a grant in each, and the person can turn off one and keep the other.
- A token for one persona is refused on another persona's addresses, so an app connected to Work never reads Personal.

The data stays apart, but the person's identifier is the same in every persona. An app the person connects to both Work and Personal can tell that they belong to one person, and so can two apps that compare the identifiers they hold.

## The person picks the persona when they connect

The consent screen asks which persona your app may use. Your app does not choose it, and it does not need to: from then on its session is for that one persona. An app that [shows several side by side](../../apps/several-personas/) can ask for more than one, and then the person switches on each persona it may use. An app can suggest one with a hint, and it can send the person back to pick another. [Let people choose a persona](../../apps/choose-a-persona/) shows both.
