---
title: "Add Hypersona with Bolt"
description: "Keep the data of an app you made in Bolt in each person's own Hypersona: publish it, paste one line, and register its address."
mode: how-to
verified:
  commit: b459613843db2c052c0543708515866ed023e7f5
  evidence: "Not run in Bolt: it needs a Bolt account. Publish, the bolt.host address, public and private sites, Update and the pencil that edits the address were read in Bolt's help center (bolt-cloud/hosting/publish) on 21 Dec 2026. Its help center does not say that the chat opens a link in a message, so the page says how to notice when it did not. The steps to register, connect and invite are the ones on the Register and Review pages, read in code there. On 21 Dec 2026 the setup guide's own steps ran by hand in a new Vite vanilla-ts app with @hypersona-org/sdk 0.13.0 from npm against app.hypersona.org: hypersona search todo, hypersona add todo Todo, the OAuthSession and shape code, npm run build and hypersona pull --check. That app.hypersona.org refuses to show inside another page's frame ran the same day: its sign-in page answers X-Frame-Options DENY and frame-ancestors 'none'."
---

An app you made in Bolt can keep its records in each person's own Hypersona instead of a database you look after. Bolt writes the code. You publish the app and register its address.

You need a Bolt account and a Hypersona account. Signing in at `https://app.hypersona.org/sign-in` makes the second.

These steps follow Bolt's documentation of 21 December 2026. Hypersona has not yet run them from start to finish in Bolt.

## 1. Publish the app once

Press **Publish** in the top-right corner, then **Publish** again. After about a minute Bolt shows a link to your app at an address ending in `bolt.host`. Bolt makes up the first part, so change it now if you want another name: Hypersona knows an app by its address.

Keep the site **Public**. Hypersona has to read a file from that address, and it cannot sign in to a private site.

## 2. Paste the prompt

In the chat, paste:

```text wrap
Set up Hypersona in this app: read https://developer.hypersona.org/prompts/setup.md and follow it. The app is published at <your app's address>. Serve its client ID document from there, at /client.json.
```

Put the address from step 1 in place of `<your app's address>`. Bolt should answer with a plan first: which records move to Hypersona, and which shape it picked for them. If it starts building without naming a shape, it did not read the guide. Paste [the whole guide](../prompt/#if-your-agent-cannot-open-web-pages) instead.

## 3. Publish again and register

Open the **Publish** menu and press **Update**. Asking Bolt in the chat to publish costs tokens, the button does not. Then open `<your app's address>/client.json` in your browser. You should see a few lines of JSON that name your app. If you see the app itself, tell Bolt: "Serve client.json as a static file."

Now the step only you can do:

1. Open `https://app.hypersona.org/admin/developer`. The first time, pick a developer name. It cannot change.
2. Choose **Register an app**, then **I host my own document**.
3. Paste the address of `client.json` and register. Settle the app's name and address first: both are fixed from here on.

## 4. Connect on the published address

Open the published app in its own browser tab, press **Connect with Hypersona**, approve, and add a made-up record. It shows up at `https://app.hypersona.org/admin` too, because that is now where it is stored.

The Connect button does not work inside the preview. Hypersona's sign-in never opens inside another page, and the preview has an address you did not register. Use the `bolt.host` address each time you test, and update the site first.

Until Hypersona has reviewed the app, only you and the people you invite can connect it, even though anyone can open its address. [How app review works](../../apps/review/) says how to invite someone, and how to open the app to everyone.
