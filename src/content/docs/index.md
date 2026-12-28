---
title: "Hypersona for developers"
description: "Build apps and agents on the person's own typed data. Hypersona stores it, checks it, and enforces who may touch it, so your app ships without a database."
mode: explanation
hero:
  title: "Ship an app without a database"
  tagline: "Hypersona keeps each person's typed data in their own store. Your app and their AI agents read and write it under the person's consent, so you build the screens and nothing behind them."
  image:
    file: ../../assets/brand/hypersona-glyph.svg
    alt: ""
  actions:
    - text: "Quickstart"
      link: ./start/quickstart/
      icon: right-arrow
    - text: "Try it with an agent"
      link: ./start/agent/
      variant: minimal
verified:
  commit: d99cf4c4ba7f89c09059460f825c952be1133839
  evidence: "Read in code at this commit: LWS and MCP on one StorageService, shape checks on write, grant enforcement, the access log retention (90 days), export, and the pre-trusted MCP clients. The To-do app runs at https://hypersona-org.github.io/todo-demo/ against production. Hosting in the EU is Scaleway fr-par, read in thundr-be/infra."
---

Hypersona is a hosted store for each person's own data, typed by shared shapes. Your app keeps its to-dos, notes or recipes there instead of in a database of yours. The person decides which apps and agents may use which kinds, and everything they allow works on the same records: the to-do your app saves is the one their Claude reads and Folio Tasks shows.

<figure class="hs-illustration">
  <img class="hs-on-light" src="./illustrations/keep-light.png" width="355" height="293" alt="A person points at an open box labelled yours. Three documents go into it, and the one marked your to-dos is highlighted.">
  <img class="hs-on-dark" src="./illustrations/keep-dark.png" width="355" height="293" alt="A person points at an open box labelled yours. Three documents go into it, and the one marked your to-dos is highlighted.">
</figure>

## Pick a way in

| You want to | Start here |
| --- | --- |
| Make a small app for yourself, with no code | [Make an app with Hypersona Build](./start/build/): describe it in a sentence, and Build writes it and puts it online |
| Run an app on it | [Quickstart](./start/quickstart/): start the To-do app, connect it and add a to-do, in five minutes |
| See it from an AI agent, with no code | [Try it with an agent](./start/agent/): connect Claude or ChatGPT and store a to-do |
| Learn it by building | [Build a to-do app with no backend](./learn/todo-app/): offline, the same list in other apps, and a new field |
| Let your server work while people are away | [Build a calendar that updates while the person is away](./learn/club-calendar/): a key of its own, one approval, and an update every minute |
| Let your coding agent build one | [Set up your app with a prompt](./start/prompt/): paste one line into Claude Code or Cursor, and it adds Hypersona to your app |

## What you no longer build

The To-do app's logic is about 150 lines of TypeScript, with no server behind it, because the parts every app rebuilds are the service. Its data lives in the person's store, and the SDK keeps a copy on the device that works offline and hears about changes other apps make. A shape from ShapeHub says what a to-do is, and the server checks every write against it, whoever sends it. Sign-in and consent are one Connect with Hypersona button, and the person approves on Hypersona's screen. And the person's own agents, Claude, ChatGPT or Claude Code, connect over MCP to the same to-dos without you writing an integration.

The person gets something too: their data outlives your app, they see every change in their activity for 90 days, and they can export it all as one zip. The service runs in the EU, on Scaleway in Paris.

## How it fits together

A **persona** is the identity an app acts as, and it owns one store. A **shape** describes a kind of data, such as a to-do, so every app that uses it means the same thing. Apps reach the store over **LWS** and agents over **MCP**, and a **grant** says what each one may do, kind by kind. Because the data belongs to the persona and not to any client, the person can replace any app or agent and keep everything. [How Hypersona works](./how-it-works/) puts the four together.

## The developer preview

Hypersona is in developer preview at `https://app.hypersona.org`, and anyone can sign in. [Developer preview](./preview/) says what it includes and what to know before you build, and [Roadmap](./roadmap/) says what comes next.
