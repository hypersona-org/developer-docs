---
title: "Add Hypersona with Replit"
description: "Keep the data of an app you made with Replit Agent in each person's own Hypersona: publish it, paste one line, and register its address."
mode: how-to
verified:
  commit: b459613843db2c052c0543708515866ed023e7f5
  evidence: "Not run in Replit: it needs a Replit account. Agent fetching specific pages, the private and changing replit.dev address, Publish, the replit.app domain and the access levels were read in Replit's documentation (features/agent/web-search, development-urls, build/publish-your-app) on 21 Dec 2026. The steps to register, connect and invite are the ones on the Register and Review pages, read in code there. On 21 Dec 2026 the setup guide's own steps ran by hand in a new Vite vanilla-ts app with @hypersona-org/sdk 0.13.0 from npm against app.hypersona.org: hypersona search todo, hypersona add todo Todo, the OAuthSession and shape code, npm run build and hypersona pull --check. That app.hypersona.org refuses to show inside another page's frame ran the same day: its sign-in page answers X-Frame-Options DENY and frame-ancestors 'none'."
---

An app you made with Replit Agent can keep its records in each person's own Hypersona instead of a database you look after. Agent writes the code. You publish the app and register its address.

You need a Replit account and a Hypersona account. Signing in at `https://app.hypersona.org/sign-in` makes the second.

These steps follow Replit's documentation of 21 December 2026. Hypersona has not yet run them from start to finish in Replit.

## 1. Publish the app once

Press **Publish** in the upper-right corner, choose the first part of the address ending in `replit.app`, and press **Publish**. Replit shows the live address, such as `https://my-chores.replit.app`. Replit charges for some kinds of publishing: its own pages say what yours costs.

Set the access level to **Public**. Hypersona has to read a file from that address, and it cannot sign in to Replit or type a password.

## 2. Paste the prompt

In the chat with Agent, paste:

```text wrap
Set up Hypersona in this app: read https://developer.hypersona.org/prompts/setup.md and follow it. The app is published at <your app's address>. Serve its client ID document from there, at /client.json.
```

Put the address from step 1 in place of `<your app's address>`. Replit should answer with a plan first: which records move to Hypersona, and which shape it picked for them. If it starts building without naming a shape, it did not read the guide. Paste [the whole guide](../prompt/#if-your-agent-cannot-open-web-pages) instead.

## 3. Publish again and register

Press **Publish** once more, so the new version goes live. Then open `<your app's address>/client.json` in your browser. You should see a few lines of JSON that name your app. If you see the app itself, tell Replit: "Serve client.json as a static file."

Now the step only you can do:

1. Open `https://app.hypersona.org/admin/developer`. The first time, pick a developer name. It cannot change.
2. Choose **Register an app**, then **I host my own document**.
3. Paste the address of `client.json` and register. Settle the app's name and address first: both are fixed from here on.

## 4. Connect on the published address

Open the published app in its own browser tab, press **Connect with Hypersona**, approve, and add a made-up record. It shows up at `https://app.hypersona.org/admin` too, because that is now where it is stored.

The Connect button does not work in **Preview**. Hypersona's sign-in never opens inside another page, and the address ending in `replit.dev` is private and can change each time you reopen the app. Test on the `replit.app` address, and publish your changes first.

Until Hypersona has reviewed the app, only you and the people you invite can connect it, even though anyone can open its address. [How app review works](../../apps/review/) says how to invite someone, and how to open the app to everyone.
