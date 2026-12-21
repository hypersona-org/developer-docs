---
title: "Add Hypersona with Lovable"
description: "Keep the data of an app you made in Lovable in each person's own Hypersona: publish it, paste one line, and register its address."
mode: how-to
verified:
  commit: b459613843db2c052c0543708515866ed023e7f5
  evidence: "Not run in Lovable: it needs a Lovable account. Publish, the lovable.app address, the audience row and Publish changes were read in Lovable's documentation (features/publish) on 21 Dec 2026. Its documentation does not say that the project chat opens a link in a message, so the page says how to notice when it did not. The steps to register, connect and invite are the ones on the Register and Review pages, read in code there. On 21 Dec 2026 the setup guide's own steps ran by hand in a new Vite vanilla-ts app with @hypersona-org/sdk 0.13.0 from npm against app.hypersona.org: hypersona search todo, hypersona add todo Todo, the OAuthSession and shape code, npm run build and hypersona pull --check. That app.hypersona.org refuses to show inside another page's frame ran the same day: its sign-in page answers X-Frame-Options DENY and frame-ancestors 'none'."
---

An app you made in Lovable can keep its records in each person's own Hypersona instead of a database you look after. Lovable writes the code. You publish the app and register its address.

You need a Lovable account and a Hypersona account. Signing in at `https://app.hypersona.org/sign-in` makes the second.

These steps follow Lovable's documentation of 21 December 2026. Hypersona has not yet run them from start to finish in Lovable.

## 1. Publish the app once

In your project, press **Publish**, keep or change the address ending in `lovable.app`, and press **Publish** again. Lovable shows the live address, such as `https://my-chores.lovable.app`. You need it now because Hypersona knows an app by its address.

Leave the audience at **Visible to anyone with the link**. Hypersona has to read a file from that address, and it cannot sign in to Lovable.

## 2. Paste the prompt

In your project's chat, paste:

```text wrap
Set up Hypersona in this app: read https://developer.hypersona.org/prompts/setup.md and follow it. The app is published at <your app's address>. Serve its client ID document from there, at /client.json.
```

Put the address from step 1 in place of `<your app's address>`. Lovable should answer with a plan first: which records move to Hypersona, and which shape it picked for them. If it starts building without naming a shape, it did not read the guide. Paste [the whole guide](../prompt/#if-your-agent-cannot-open-web-pages) instead.

## 3. Publish again and register

Press **Publish**, then **Publish changes**. Then open `<your app's address>/client.json` in your browser. You should see a few lines of JSON that name your app. If you see the app itself, tell Lovable: "Serve client.json as a static file."

Now the step only you can do:

1. Open `https://app.hypersona.org/admin/developer`. The first time, pick a developer name. It cannot change.
2. Choose **Register an app**, then **I host my own document**.
3. Paste the address of `client.json` and register. Settle the app's name and address first: both are fixed from here on.

## 4. Connect on the published address

Open the published app in its own browser tab, press **Connect with Hypersona**, approve, and add a made-up record. It shows up at `https://app.hypersona.org/admin` too, because that is now where it is stored.

The Connect button does not work inside the preview. Hypersona's sign-in never opens inside another page, and the preview has an address you did not register. Use the `lovable.app` address each time you test, and publish your changes first.

Until Hypersona has reviewed the app, only you and the people you invite can connect it, even though anyone can open its address. [How app review works](../../apps/review/) says how to invite someone, and how to open the app to everyone.
