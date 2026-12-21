---
title: "Add Hypersona with Claude Code"
description: "Paste one line into Claude Code, and it moves your app's records into each person's own Hypersona. You register the app and approve the connection by hand."
mode: how-to
verified:
  commit: b459613843db2c052c0543708515866ed023e7f5
  evidence: "Not run in Claude Code's terminal on this page's date: an attempt to start it with claude -p in a cloud container stopped at its sign-in. What ran instead: a Claude Code cloud session worked through the guide's steps 1, 2 and 4 in a small chores app; registering and connecting (steps 3 and 5) need a person's account and were not run. The plugin commands are the ones in the hypersona-org/plugins README and the setup guide; starting Claude Code in the project folder and web fetches asking for permission were read in Claude Code's documentation on 21 Dec 2026. The steps to register, connect and invite are the ones on the Register and Review pages, read in code there. On 21 Dec 2026 the setup guide's own steps ran by hand in a new Vite vanilla-ts app with @hypersona-org/sdk 0.13.0 from npm against app.hypersona.org: hypersona search todo, hypersona add todo Todo, the OAuthSession and shape code, npm run build and hypersona pull --check. That app.hypersona.org refuses to show inside another page's frame ran the same day: its sign-in page answers X-Frame-Options DENY and frame-ancestors 'none'."
---

Claude Code adds Hypersona to an app you already have on your computer: it picks a shared shape for your records, installs the SDK, adds the **Connect with Hypersona** button and replaces the app's own storage. You register the app, because only you can sign in as yourself.

You need Claude Code, Node 22.12 or later, and a Hypersona account. Signing in at `https://app.hypersona.org/sign-in` makes one.

The guide's code steps ran on 21 December 2026 in a Claude Code cloud session. Hypersona has not yet run this page from start to finish: installing the plugin, registering and connecting are not tested.

## 1. Install the plugin

The Hypersona plugin gives Claude Code the code for each step, so it does not depend on reading web pages. Start `claude` in your app's folder and run:

```text
/plugin marketplace add hypersona-org/plugins
/plugin install hypersona@hypersona
```

You can skip this step. Claude Code then reads the same instructions from this site, and may ask whether it can fetch from `developer.hypersona.org`.

## 2. Paste the prompt

```text wrap
Set up Hypersona in this app: read https://developer.hypersona.org/prompts/setup.md and follow it.
```

Claude Code looks at your app first and answers with a plan: which records move to Hypersona, and which shape it picked for them. Nothing changes until you agree. If the shape is wrong, say what the records are, in your own words.

## 3. Register the app

This is the step you do by hand. Claude Code tells you the address your development server uses, such as `http://localhost:5173/`, and waits for a client ID.

1. Open `https://app.hypersona.org/admin/developer`. The first time, pick a developer name. It cannot change.
2. Choose **Register an app**, then **Hypersona hosts the client ID document**.
3. Fill in the **Name**, an **App link name** such as `chores`, and the development address as **Redirect URI 1**, with its slash at the end.
4. Copy the client ID, `https://app.hypersona.org/clients/<developer name>/<app link name>`, into the chat. It is not a secret.

## 4. Try it

Claude Code finishes the code and starts the app. Open it, press **Connect with Hypersona**, approve, and add a made-up record. It shows up at `https://app.hypersona.org/admin` too, because that is now where it is stored.

If connecting fails, paste the exact message into the chat. The usual cause is an address in the browser that is not the redirect URI you registered, such as another port.

The app works for your own account now. [Put it online for your friends](../../apps/put-online/) when you want someone else to use it.
